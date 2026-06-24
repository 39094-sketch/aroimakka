import { useState } from "react";
import { Sparkles, HelpCircle, ArrowRight, CheckCircle2, AlertTriangle, RefreshCw } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { PestType } from "../types";

interface AIPestAdvisorProps {
  onPreFillRequest: (pestType: PestType, description: string) => void;
}

const COMMON_SYMPTOMS = [
  {
    label: "Scratching in Walls/Pantry Droppings",
    pestType: "Rats" as PestType,
    text: "I hear faint scratching in the ceiling and attic at night, and found tiny dark, grain-like droppings near the pantry shelves."
  },
  {
    label: "Countertop Ants marching to sink",
    pestType: "Insects" as PestType,
    text: "There is a continuous line of small black ants marching from the window frame toward the kitchen sink and sugar jar."
  },
  {
    label: "Wood dust / winged insects near baseboards",
    pestType: "Termites" as PestType,
    text: "I noticed a small pile of fine, light-colored sawdust-like residue on the floorboards, and found dead winged insects near the window."
  },
  {
    label: "Itchy bites / Bed mattress spots",
    pestType: "Insects" as PestType,
    text: "Woke up with lines of extremely itchy red bumps on arms, and spotted tiny reddish-brown spots near the seams of the mattress."
  }
];

export default function AIPestAdvisor({ onPreFillRequest }: AIPestAdvisorProps) {
  const [description, setDescription] = useState("");
  const [selectedPest, setSelectedPest] = useState<PestType>("Insects");
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const handleSymptomClick = (pest: PestType, text: string) => {
    setSelectedPest(pest);
    setDescription(text);
  };

  const handleGetAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    setAdvice(null);
    setLoadingStep(0);

    // Dynamic reassurance steps during loading
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % 4);
    }, 1500);

    try {
      const response = await fetch("/api/pest-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, pestType: selectedPest })
      });
      const data = await response.json();
      if (data.advice) {
        setAdvice(data.advice);
      } else if (data.error) {
        setAdvice(`### ⚠️ System Error\n\n${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setAdvice(`### ⚠️ Network Connection Refused\n\nCould not connect to Aroimakka AI diagnostics server. Please request a quote directly.`);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const getLoadingMessage = () => {
    switch (loadingStep) {
      case 0: return "Analyzing structural vulnerability traits...";
      case 1: return "Consulting professional entomology knowledge bases...";
      case 2: return "Evaluating safest pet-friendly treatment options...";
      case 3: return "Formulating customized barrier recommendation...";
      default: return "Processing...";
    }
  };

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden" id="ai-advisor">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 h-96 w-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 h-96 w-96 bg-emerald-600/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/25 px-4.5 py-1.5 rounded-full text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="h-4 w-4 text-blue-400" />
            <span>Aroimakka Smart Diagnostic tool</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Identify Pest Threats instantly with AI
          </h2>
          <p className="text-slate-400 leading-relaxed text-base">
            Describe what you're seeing or hearing in your home. Our custom trained AI Pest Advisor will immediately analyze species traits, assess threat urgency, and suggest immediate safe home measures.
          </p>
        </div>

        {/* Advisor Interface Container */}
        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Inputs Panel (Left) */}
          <div className="lg:col-span-6 bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold font-display flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-blue-400" />
              <span>Describe Your Concern</span>
            </h3>

            {/* Quick Presets list */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                Or choose common symptoms:
              </span>
              <div className="flex flex-wrap gap-2">
                {COMMON_SYMPTOMS.map((symptom, i) => (
                  <button
                    key={i}
                    onClick={() => handleSymptomClick(symptom.pestType, symptom.text)}
                    className="text-xs text-left bg-slate-800 hover:bg-slate-700 active:bg-blue-950 border border-slate-700 text-slate-300 hover:text-white px-3.5 py-2.5 rounded-xl transition-all cursor-pointer"
                    id={`symptom-preset-${i}`}
                  >
                    {symptom.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleGetAdvice} className="space-y-5">
              {/* Pest category dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Suspected Category
                </label>
                <select
                  value={selectedPest}
                  onChange={(e) => setSelectedPest(e.target.value as PestType)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  id="advisor-select-pest"
                >
                  <option value="Insects">Insects (Ants, Bed bugs, Cockroaches)</option>
                  <option value="Rats">Rats & Rodents</option>
                  <option value="Termites">Termites (Wood Borers)</option>
                  <option value="Disinfection">Disinfection (Sewer fly, sanitization)</option>
                  <option value="Other">Other Pests</option>
                </select>
              </div>

              {/* Free-text input */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  What are you experiencing?
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Example: I've noticed little dark particles near my kitchen cupboards and woke up with three red bites on my feet. I hear scratching noises in the wall studs at night..."
                  rows={5}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none leading-relaxed"
                  id="advisor-textarea-desc"
                  required
                ></textarea>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading || !description.trim()}
                className={`w-full flex items-center justify-center gap-2 font-semibold px-6 py-4.5 rounded-2xl transition-all cursor-pointer shadow-md ${
                  loading || !description.trim()
                    ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                    : "bg-blue-700 text-white hover:bg-blue-800 hover:shadow-blue-700/10"
                }`}
                id="advisor-btn-submit"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-5 w-5 animate-spin text-blue-300" />
                    <span>Analyzing Signs...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 text-blue-300" />
                    <span>Generate AI Diagnostic Report</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Advice Report Output (Right) */}
          <div className="lg:col-span-6 flex flex-col h-full min-h-[420px]">
            <div className="flex-1 bg-slate-800/30 border border-slate-700/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              
              {loading ? (
                /* Loading State */
                <div className="flex-1 flex flex-col items-center justify-center space-y-6 py-12 text-center" id="advisor-report-loading">
                  <div className="relative">
                    <div className="h-16 w-16 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin"></div>
                    <Sparkles className="h-6 w-6 text-blue-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-semibold tracking-wide text-white">Consulting Aroimakka AI</h4>
                    <p className="text-xs text-slate-400 animate-pulse">{getLoadingMessage()}</p>
                  </div>
                </div>
              ) : advice ? (
                /* Diagnostic advice displayed */
                <div className="flex-grow flex flex-col justify-between" id="advisor-report-result">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-700 pb-3 mb-3">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="text-xs font-bold uppercase tracking-wider">Analysis Formulated</span>
                      </div>
                      <span className="text-[10px] text-slate-400 tracking-wider">SECURE GEN-AI ENGINE</span>
                    </div>

                    {/* Styled Markdown block */}
                    <div className="text-sm text-slate-300 max-h-[340px] overflow-y-auto pr-2 markdown-body">
                      <ReactMarkdown>{advice}</ReactMarkdown>
                    </div>
                  </div>

                  {/* Pre-fill Action */}
                  <div className="mt-8 border-t border-slate-700/60 pt-5 flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <div className="text-left">
                      <span className="text-[11px] font-bold text-slate-500 uppercase block tracking-wider">Aroimakka Guarantee</span>
                      <span className="text-xs text-slate-300 font-medium">Pet-Safe sprays only. &lt; 2h Callback response.</span>
                    </div>

                    <button
                      onClick={() => onPreFillRequest(selectedPest, description)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-medium text-sm px-5 py-3 rounded-xl transition-all cursor-pointer shadow-md shadow-blue-700/10"
                      id="advisor-btn-prefill"
                    >
                      <span>Apply Advice to Form</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                /* Neutral State */
                <div className="flex-1 flex flex-col items-center justify-center space-y-4 text-center py-12" id="advisor-report-placeholder">
                  <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
                    <AlertTriangle className="h-8 w-8 text-slate-400" />
                  </div>
                  <div className="max-w-xs space-y-1">
                    <h4 className="text-sm font-semibold text-slate-300">Diagnostic Summary Awaiting</h4>
                    <p className="text-xs text-slate-500">
                      Submit a brief description on the left to receive customized treatment suggestions and home protection tips.
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
