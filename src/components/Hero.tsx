import { motion } from "motion/react";
import { ShieldCheck, Leaf, Sparkles, AlertCircle, ArrowRight } from "lucide-react";

interface HeroProps {
  onStartInspection: () => void;
  onTryAIAdvisor: () => void;
}

export default function Hero({ onStartInspection, onTryAIAdvisor }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50/30 py-20 lg:py-28" id="hero-section">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.15]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Trust Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-blue-800 text-xs font-semibold tracking-wide uppercase"
              id="hero-trust-badge"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-600 animate-pulse" />
              <span>Eco-Safe & Pet-Friendly Pest Control</span>
            </motion.div>

            {/* Catchy Slogan Slogan */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-blue-900 leading-[1.1]"
                id="hero-headline"
              >
                Don't let pests find your home{" "}
                <span className="text-orange-500 relative inline-block">
                  delicious.
                  <span className="absolute left-0 bottom-1 w-full h-1.5 bg-orange-100 -z-10 rounded-full"></span>
                </span>
                <br />
                <span className="text-slate-800">Aroimakka stops the infestation fast.</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed"
                id="hero-subheadline"
              >
                Protect your home, children, and pets with our advanced, licensed pest elimination solutions. We use eco-friendly, non-toxic treatments that act fast and guard against future invasions.
              </motion.p>
            </div>

            {/* Trust Indicators Cards */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid sm:grid-cols-3 gap-4 pt-2"
              id="hero-badges-container"
            >
              <div className="flex items-center gap-3 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl">
                  <Leaf className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-slate-800 leading-tight">100% Non-Toxic</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Pet & Plant Safe</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="bg-blue-50 text-blue-600 p-2 rounded-xl">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-slate-800 leading-tight">30-Day Guarantee</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Free Re-Treatment</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="bg-amber-50 text-amber-600 p-2 rounded-xl">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-slate-800 leading-tight">Fast 2h Response</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Emergency Dispatch</p>
                </div>
              </div>
            </motion.div>

            {/* Call To Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              id="hero-ctas"
            >
              <button
                onClick={onStartInspection}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-2xl shadow-lg shadow-blue-600/20 hover:shadow-blue-600/35 hover:-translate-y-0.5 transition-all cursor-pointer"
                id="hero-cta-quote"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                onClick={onTryAIAdvisor}
                className="inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white font-medium px-8 py-4 rounded-2xl hover:-translate-y-0.5 transition-all cursor-pointer border border-slate-800 shadow-sm"
                id="hero-cta-ai"
              >
                <Sparkles className="h-4.5 w-4.5 text-blue-400" />
                <span>Try AI Pest Advisor</span>
              </button>
            </motion.div>
          </div>

          {/* Right Banner/Graphic */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto max-w-[420px] lg:max-w-none"
              id="hero-graphic"
            >
              {/* Outer Decorative Glow */}
              <div className="absolute inset-0 bg-blue-500/10 rounded-[2.5rem] blur-2xl transform rotate-3"></div>
              
              <div className="relative bg-white border border-slate-100 shadow-xl rounded-[2.5rem] p-6 lg:p-8 overflow-hidden">
                {/* Simulated Technician / Safety Badge Card */}
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-50 pb-4">
                    <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">Active Coverage</span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Technicians Online
                    </span>
                  </div>

                  {/* High Quality Visual Representation */}
                  <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-40 w-40 bg-blue-600/20 rounded-full blur-2xl"></div>
                    
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center font-bold text-lg text-white">
                        AM
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base">Aroimakka Team</h3>
                        <p className="text-xs text-blue-300">Certified Entomology Squad</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-slate-300 border-t border-slate-800 pt-4">
                      <div className="flex justify-between">
                        <span>Pest Elimination Rate</span>
                        <span className="font-semibold text-white">100% Guaranteed</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Chemical Safety</span>
                        <span className="font-semibold text-emerald-400">Class IV Safe (Eco)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Average Arrival Time</span>
                        <span className="font-semibold text-white">&lt; 90 Minutes</span>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Status Card */}
                  <div className="bg-blue-50/50 rounded-2xl p-4.5 border border-blue-50 text-left space-y-3">
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      "We had an ant issue in our baby's nursery. The technician from Aroimakka arrived in 1 hour, explained everything, and used completely safe, odorless sprays. Haven't seen a bug since!"
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-slate-800">Napatsorn K.</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-500">Homeowner in Bangkok</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
