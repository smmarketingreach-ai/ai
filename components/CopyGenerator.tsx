import React, { useState } from 'react';
import { generateAdCopyData } from '../services/geminiService';
import { CopyResult } from '../types';
import { Loader2, Copy, Sparkles, MessageSquare, PenTool, BookOpen, Quote, Image as ImageIcon } from 'lucide-react';

const CopyGenerator: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [benefits, setBenefits] = useState('');
  const [tone, setTone] = useState('Persuasive & Urgent');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CopyResult[] | null>(null);

  const handleGenerate = async () => {
    if (!productName || !benefits) return;
    setLoading(true);
    setResults(null);
    try {
      const data = await generateAdCopyData(productName, benefits, tone);
      setResults(data);
    } catch (e) {
      alert("Failed to generate copy.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast here
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white tracking-tight">High-Converting Ad Copy</h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Generate persuasive headlines, primary text, and descriptions in seconds using proven direct-response frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6 bg-[#0A0F2C] p-6 rounded-2xl border border-[#1E2345] backdrop-blur-sm h-fit shadow-lg">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-300">Product Name</label>
            <input
              type="text"
              className="w-full bg-[#050505] border border-[#1E2345] rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#2663FF] focus:outline-none transition"
              placeholder="e.g. GlowUp Serum"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-300">Key Benefits</label>
            <textarea
              className="w-full bg-[#050505] border border-[#1E2345] rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#2663FF] focus:outline-none transition h-32 resize-none"
              placeholder="List features, pain points solved, and guarantees..."
              value={benefits}
              onChange={(e) => setBenefits(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-300">Tone</label>
            <select
              className="w-full bg-[#050505] border border-[#1E2345] rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#2663FF] focus:outline-none transition"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              <option>Persuasive & Urgent</option>
              <option>Friendly & Casual</option>
              <option>Professional & Authoritative</option>
              <option>Emotional & Story-driven</option>
              <option>Witty & Humorous</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !productName}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-200 flex items-center justify-center gap-2
              ${loading || !productName 
                ? 'bg-[#1E2345] cursor-not-allowed text-slate-400' 
                : 'bg-[#2663FF] hover:bg-[#1a55eb] shadow-lg shadow-[#2663FF]/25 hover:scale-[1.02]'}`}
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            {loading ? 'Writing Magic...' : 'Generate Copy'}
          </button>
        </div>

        <div className="md:col-span-2 space-y-8">
          {!results && !loading && (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-slate-500 bg-[#0A0F2C]/30 border border-dashed border-[#1E2345] rounded-2xl p-8 text-center">
              <MessageSquare className="w-16 h-16 mb-6 opacity-30" />
              <h3 className="text-xl font-semibold text-slate-400 mb-2">Writer's Block?</h3>
              <p className="max-w-sm mx-auto">Fill in your product benefits. We'll write 3 distinct ad variations optimized for clicks.</p>
            </div>
          )}

          {results && results.map((ad, idx) => (
            <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-xl animate-fade-in-up border border-slate-200">
               <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <PenTool className="w-3 h-3" /> {ad.angle}
                  </span>
                  <span className="text-xs text-slate-400">Ad Variation #{idx + 1}</span>
               </div>
               <div className="p-6 space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                       <label className="text-xs font-bold text-slate-400 uppercase">Primary Text</label>
                       <button onClick={() => copyToClipboard(ad.primaryText)} className="text-slate-400 hover:text-[#2663FF] flex items-center gap-1 text-xs">
                         <Copy className="w-3 h-3" /> Copy
                       </button>
                    </div>
                    <p className="text-slate-800 whitespace-pre-line text-sm leading-relaxed font-medium">{ad.primaryText}</p>
                  </div>
                  
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 shadow-inner">
                     <div className="text-xs text-slate-400 mb-2 font-semibold">Preview</div>
                     <div className="h-32 bg-slate-200 rounded mb-4 flex flex-col items-center justify-center text-slate-400">
                        <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                        <span className="text-xs">Image/Video Creative</span>
                     </div>
                     
                     <div className="flex justify-between items-start">
                        <div className="flex-1 pr-4">
                           <div className="flex items-center gap-2 mb-1 group cursor-pointer" onClick={() => copyToClipboard(ad.headline)}>
                              <h4 className="font-bold text-slate-900 text-base leading-tight group-hover:text-[#2663FF] transition-colors">{ad.headline}</h4>
                           </div>
                           <div className="flex items-center gap-2 group cursor-pointer" onClick={() => copyToClipboard(ad.description)}>
                             <p className="text-sm text-slate-500 group-hover:text-[#2663FF] transition-colors">{ad.description}</p>
                           </div>
                        </div>
                        <button className="bg-slate-200 text-slate-700 px-5 py-2 rounded-md text-sm font-bold border border-slate-300">Shop Now</button>
                     </div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Section */}
      <div className="border-t border-[#1E2345] pt-12 pb-8">
        <h3 className="text-2xl font-bold text-white mb-6">The Science of Persuasion</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#0A0F2C] p-8 rounded-xl border border-[#1E2345] flex gap-6">
            <div className="w-12 h-12 bg-[#2663FF]/20 rounded-full flex-shrink-0 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#00F2FF]" />
            </div>
            <div>
              <h4 className="font-bold text-white text-lg mb-2">AIDA Framework</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-2">
                <strong className="text-white">Attention:</strong> Stop the scroll with a hook.<br/>
                <strong className="text-white">Interest:</strong> Engage with relevant facts.<br/>
                <strong className="text-white">Desire:</strong> Show benefits and life change.<br/>
                <strong className="text-white">Action:</strong> Tell them exactly what to do next.
              </p>
            </div>
          </div>

           <div className="bg-[#0A0F2C] p-8 rounded-xl border border-[#1E2345] flex gap-6">
            <div className="w-12 h-12 bg-[#2663FF]/20 rounded-full flex-shrink-0 flex items-center justify-center">
              <Quote className="w-6 h-6 text-[#00F2FF]" />
            </div>
            <div>
              <h4 className="font-bold text-white text-lg mb-2">PAS Framework</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-2">
                <strong className="text-white">Problem:</strong> Call out the user's pain point.<br/>
                <strong className="text-white">Agitation:</strong> Make it emotional/urgent.<br/>
                <strong className="text-white">Solution:</strong> Present your product as the only fix.
              </p>
              <p className="text-xs text-slate-500 mt-2">Best for: "Short & Punchy" or "Urgent" tones.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CopyGenerator;