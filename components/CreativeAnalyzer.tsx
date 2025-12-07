import React, { useState, useRef } from 'react';
import { analyzeCreativeImage } from '../services/geminiService';
import { CreativeAnalysisResult } from '../types';
import { Loader2, Upload, ScanEye, AlertTriangle, ThumbsUp, Activity, Eye, MousePointerClick, Zap } from 'lucide-react';

const CreativeAnalyzer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [context, setContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CreativeAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be under 5MB");
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = reader.result as string;
        // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64Data = base64String.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setLoading(true);
    
    try {
      const base64Data = await convertToBase64(selectedFile);
      const data = await analyzeCreativeImage(base64Data, selectedFile.type, context);
      setResult(data);
    } catch (e) {
      alert("Analysis failed. Please try a different image.");
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white tracking-tight">Creative Audit AI</h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Your creative accounts for 70% of ad performance. Upload your photo ad or a video frame to get instant AI feedback on stopping power and clarity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div 
            className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center transition-all h-[400px] relative overflow-hidden
              ${previewUrl ? 'border-[#2663FF] bg-[#0A0F2C]' : 'border-[#1E2345] bg-[#0A0F2C]/30 hover:border-[#00F2FF]/50 hover:bg-[#0A0F2C]/50'}`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files?.[0]) {
                 const file = e.dataTransfer.files[0];
                 if(file.type.startsWith('image/')) {
                     setSelectedFile(file);
                     setPreviewUrl(URL.createObjectURL(file));
                     setResult(null);
                 }
              }
            }}
          >
            {previewUrl ? (
              <div className="relative w-full h-full flex items-center justify-center group">
                <img src={previewUrl} alt="Preview" className="max-h-full max-w-full rounded-lg shadow-2xl object-contain" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                   <button 
                    onClick={() => { setSelectedFile(null); setPreviewUrl(null); setResult(null); }}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform"
                   >
                    Remove Image
                   </button>
                </div>
              </div>
            ) : (
              <div className="text-center cursor-pointer p-10" onClick={() => fileInputRef.current?.click()}>
                <div className="w-20 h-20 bg-[#1E2345] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Upload className="w-10 h-10 text-slate-400" />
                </div>
                <p className="text-slate-300 font-bold text-xl mb-2">Click to upload</p>
                <p className="text-slate-500 text-sm">or drag & drop your ad creative</p>
                <p className="text-slate-600 text-xs mt-4 uppercase tracking-wider">Supports JPG, PNG (Max 5MB)</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-300">Ad Context (Optional)</label>
            <textarea
              className="w-full bg-[#050505] border border-[#1E2345] rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#2663FF] focus:outline-none transition h-24 resize-none"
              placeholder="E.g. Video thumbnail for a skincare product, targeting women 30+..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !selectedFile}
            className={`w-full py-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2
              ${loading || !selectedFile
                ? 'bg-[#1E2345] cursor-not-allowed text-slate-400' 
                : 'bg-[#00F2FF] hover:bg-[#00d0db] text-black shadow-lg shadow-[#00F2FF]/25 hover:scale-[1.02]'}`}
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <ScanEye className="w-5 h-5" />}
            {loading ? 'Analyzing Pixels...' : 'Run Audit'}
          </button>
        </div>

        {/* Results Section */}
        <div className="bg-[#0A0F2C] rounded-2xl p-8 border border-[#1E2345] flex flex-col h-full min-h-[500px] shadow-2xl relative overflow-hidden">
          {!result ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 opacity-40">
              <Activity className="w-24 h-24 mb-6" />
              <p className="text-xl font-medium">Waiting for creative input...</p>
            </div>
          ) : (
            <div className="space-y-8 animate-fade-in relative z-10">
              <div className="flex items-center justify-between border-b border-[#1E2345] pb-6">
                <div>
                   <h3 className="text-2xl font-bold text-white mb-1">Audit Results</h3>
                   <span className="text-sm text-slate-400 flex items-center gap-1">
                     <Zap className="w-3 h-3 text-yellow-400" /> Powered by Vision AI
                   </span>
                </div>
                <div className="text-right">
                  <div className={`text-5xl font-black ${getScoreColor(result.score)} drop-shadow-lg`}>{result.score}</div>
                  <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">Global Score</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-[#050505] p-5 rounded-xl border border-[#1E2345]">
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Stopping Power</span>
                    <p className={`text-lg font-bold mt-1 ${result.stopScrollPotential === 'High' ? 'text-green-400' : result.stopScrollPotential === 'Medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                      {result.stopScrollPotential}
                    </p>
                 </div>
                 <div className="bg-[#050505] p-5 rounded-xl border border-[#1E2345]">
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Verdict</span>
                    <p className="text-white font-medium text-sm mt-1 line-clamp-2">{result.overallFeedback.split('.')[0]}.</p>
                 </div>
              </div>

              <div className="space-y-6">
                <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-emerald-400 mb-3 uppercase tracking-wide">
                    <ThumbsUp className="w-4 h-4" /> Winning Elements
                  </h4>
                  <ul className="space-y-2">
                    {result.strengths.map((s, i) => (
                       <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                         {s}
                       </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-amber-500/5 p-4 rounded-xl border border-amber-500/10">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-amber-400 mb-3 uppercase tracking-wide">
                    <AlertTriangle className="w-4 h-4" /> Opportunities
                  </h4>
                  <ul className="space-y-2">
                    {result.improvements.map((s, i) => (
                       <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                         <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                         {s}
                       </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-[#050505] p-4 rounded-lg border-l-4 border-[#2663FF] text-sm text-slate-300 leading-relaxed italic">
                "{result.overallFeedback}"
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="border-t border-[#1E2345] pt-12 pb-8">
        <h3 className="text-2xl font-bold text-white mb-6">How Vision AI Scores Your Ad</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-[#0A0F2C] p-6 rounded-xl border border-[#1E2345]">
             <div className="w-10 h-10 bg-[#2663FF]/20 rounded-full flex items-center justify-center mb-4">
               <Eye className="w-5 h-5 text-[#00F2FF]" />
             </div>
             <h4 className="font-bold text-white mb-2">Focal Point Analysis</h4>
             <p className="text-sm text-slate-400">
               Does the eye immediately go to the product or value proposition? We check for clutter and visual hierarchy.
             </p>
           </div>
           <div className="bg-[#0A0F2C] p-6 rounded-xl border border-[#1E2345]">
             <div className="w-10 h-10 bg-pink-500/20 rounded-full flex items-center justify-center mb-4">
               <MousePointerClick className="w-5 h-5 text-pink-400" />
             </div>
             <h4 className="font-bold text-white mb-2">CTR Prediction</h4>
             <p className="text-sm text-slate-400">
               We compare your creative against patterns found in high-CTR ads (e.g., contrasting colors, human faces, bold text).
             </p>
           </div>
           <div className="bg-[#0A0F2C] p-6 rounded-xl border border-[#1E2345]">
             <div className="w-10 h-10 bg-[#00F2FF]/20 rounded-full flex items-center justify-center mb-4">
               <ScanEye className="w-5 h-5 text-[#00F2FF]" />
             </div>
             <h4 className="font-bold text-white mb-2">Text-to-Image Ratio</h4>
             <p className="text-sm text-slate-400">
               Too much text kills reach. We ensure your ad communicates clearly without triggering Facebook's "low quality" filters.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeAnalyzer;