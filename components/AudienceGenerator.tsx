import React, { useState } from 'react';
import { generateAudienceData } from '../services/geminiService';
import { AudienceResult } from '../types';
import { Loader2, Users, Target, CheckCircle, Info, Layers, Crosshair, Ban } from 'lucide-react';

const AudienceGenerator: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [demographic, setDemographic] = useState('Adults 25-45, USA');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AudienceResult[] | null>(null);

  const handleGenerate = async () => {
    if (!productName || !description) return;
    setLoading(true);
    setResults(null);
    try {
      const data = await generateAudienceData(productName, description, demographic);
      setResults(data);
    } catch (e) {
      alert("Failed to generate audience. Please check API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white tracking-tight">Laser-Targeted Audiences</h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Don't waste budget on broad reach. Find your perfect customers with AI-driven interest, behavioral targeting, and smart exclusions.
        </p>
      </div>

      {/* Tool Interface */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6 bg-[#0A0F2C] p-6 rounded-2xl border border-[#1E2345] backdrop-blur-sm h-fit shadow-lg">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-300">Product Name</label>
            <input
              type="text"
              className="w-full bg-[#050505] border border-[#1E2345] rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#2663FF] focus:outline-none transition"
              placeholder="e.g. Ergonomic Office Chair"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>
          
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-300">Product Description</label>
            <textarea
              className="w-full bg-[#050505] border border-[#1E2345] rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#2663FF] focus:outline-none transition h-32 resize-none"
              placeholder="Describe your product's key features, benefits, and problem it solves..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-300">Base Demographic</label>
            <input
              type="text"
              className="w-full bg-[#050505] border border-[#1E2345] rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#2663FF] focus:outline-none transition"
              value={demographic}
              onChange={(e) => setDemographic(e.target.value)}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !productName}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-200 flex items-center justify-center gap-2
              ${loading || !productName 
                ? 'bg-[#1E2345] cursor-not-allowed text-slate-400' 
                : 'bg-[#2663FF] hover:bg-[#1a55eb] shadow-lg shadow-[#2663FF]/25 hover:scale-[1.02]'}`}
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Target className="w-5 h-5" />}
            {loading ? 'Analyzing Data...' : 'Find Audiences'}
          </button>
        </div>

        <div className="md:col-span-2 space-y-6">
          {!results && !loading && (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-slate-500 bg-[#0A0F2C]/30 border border-dashed border-[#1E2345] rounded-2xl p-8 text-center">
              <Users className="w-16 h-16 mb-6 opacity-30" />
              <h3 className="text-xl font-semibold text-slate-400 mb-2">Ready to Hunt</h3>
              <p className="max-w-sm mx-auto">Enter your product details on the left. AI will generate 3 distinct audience segments for testing.</p>
            </div>
          )}

          {results && results.map((audience, idx) => (
            <div key={idx} className="bg-[#0A0F2C] rounded-xl p-6 border border-[#1E2345] shadow-xl animate-fade-in-up hover:border-[#2663FF]/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="bg-[#1E2345] w-6 h-6 rounded-full flex items-center justify-center text-xs">{idx + 1}</span>
                    {audience.segmentName}
                  </h3>
                  <p className="text-sm text-[#00F2FF] mt-1 pl-8">{audience.demographics}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-bold rounded-full border w-fit
                  ${idx === 0 ? 'bg-[#00F2FF]/10 text-[#00F2FF] border-[#00F2FF]/20' : 
                    idx === 1 ? 'bg-[#2663FF]/10 text-[#2663FF] border-[#2663FF]/20' : 
                    'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}>
                  {idx === 0 ? 'High Intent' : idx === 1 ? 'Competitor' : 'Psychographic'}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-[#050505] p-4 rounded-lg border border-[#1E2345]">
                  <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#00F2FF]" /> Interests
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {audience.interests.map((int, i) => (
                      <span key={i} className="px-2.5 py-1 bg-[#1E2345] text-slate-300 text-xs rounded-md border border-[#1E2345] hover:bg-[#2663FF]/20 cursor-default transition-colors">
                        {int}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-[#050505] p-4 rounded-lg border border-[#1E2345]">
                    <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#00F2FF]" /> Behaviors
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {audience.behaviors.map((beh, i) => (
                        <span key={i} className="px-2.5 py-1 bg-[#1E2345] text-slate-300 text-xs rounded-md border border-[#1E2345] hover:bg-[#2663FF]/20 cursor-default transition-colors">
                          {beh}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* Exclusions Section - New */}
                  {audience.exclusions && audience.exclusions.length > 0 && (
                    <div className="bg-[#3b0b0b]/20 p-4 rounded-lg border border-red-500/20">
                      <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center gap-2">
                        <Ban className="w-4 h-4" /> Exclude
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {audience.exclusions.map((exc, i) => (
                          <span key={i} className="px-2.5 py-1 bg-red-500/10 text-red-300 text-xs rounded-md border border-red-500/20">
                            {exc}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3 items-start bg-[#2663FF]/10 p-4 rounded-lg border border-[#2663FF]/20">
                <Info className="w-5 h-5 text-[#00F2FF] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-300 italic">
                  "{audience.reasoning}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Informational Footer for Tool */}
      <div className="border-t border-[#1E2345] pt-12 pb-8">
        <h3 className="text-2xl font-bold text-white mb-6">Targeting Masterclass: Why Interest Layering?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#0A0F2C] p-6 rounded-xl border border-[#1E2345]">
            <div className="w-10 h-10 bg-[#2663FF]/20 rounded-lg flex items-center justify-center mb-4">
              <Layers className="w-5 h-5 text-[#00F2FF]" />
            </div>
            <h4 className="font-bold text-white mb-2">The Intersection Method</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Don't just target "Dog Owners". Target "Dog Owners" AND "PetSmart Shoppers". This intersection ensures they have both the interest and the purchase behavior.
            </p>
          </div>
          <div className="bg-[#0A0F2C] p-6 rounded-xl border border-[#1E2345]">
            <div className="w-10 h-10 bg-[#2663FF]/20 rounded-lg flex items-center justify-center mb-4">
              <Crosshair className="w-5 h-5 text-[#00F2FF]" />
            </div>
            <h4 className="font-bold text-white mb-2">Competitor Conquesting</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Targeting fans of your competitors is often cheaper than broad keywords. Our AI identifies brands your customers likely follow.
            </p>
          </div>
          <div className="bg-[#0A0F2C] p-6 rounded-xl border border-[#1E2345]">
            <div className="w-10 h-10 bg-[#2663FF]/20 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-5 h-5 text-[#00F2FF]" />
            </div>
            <h4 className="font-bold text-white mb-2">No-Overlap Testing</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              We generate 3 distinct angles so your ad sets don't compete with each other (Auction Overlap), keeping your CPMs low.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudienceGenerator;