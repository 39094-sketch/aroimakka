import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AIPestAdvisor from "./components/AIPestAdvisor";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import ContactForm from "./components/ContactForm";
import AdminDashboard from "./components/AdminDashboard";
import { PestType } from "./types";
import { ShieldCheck, Heart, AlertTriangle, FileText, Check } from "lucide-react";

export default function App() {
  const [view, setView] = useState<'customer' | 'admin'>('customer');
  const [preFillPest, setPreFillPest] = useState<PestType | null>(null);
  const [preFillDesc, setPreFillDesc] = useState<string>("");

  const scrollToSection = (id: string) => {
    setView('customer');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handlePreFillRequest = (pest: PestType, desc: string) => {
    setPreFillPest(pest);
    setPreFillDesc(desc);
    scrollToSection("contact");
  };

  const handleSelectService = (pest: PestType) => {
    setPreFillPest(pest);
    setPreFillDesc(`Requesting details on: ${pest} Specialized Eco-Safe treatment.`);
    scrollToSection("contact");
  };

  const handleSelectPackage = (packageName: string, defaultPest: PestType) => {
    setPreFillPest(defaultPest);
    setPreFillDesc(`Booking Interest: ${packageName} Package. Please advise next scheduling steps.`);
    scrollToSection("contact");
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased" id="root-layout">
      {/* Navigation */}
      <Navbar currentView={view} setView={setView} />

      {view === 'customer' ? (
        /* Customer-Facing Landing Page */
        <main id="customer-landing-view">
          {/* Hero Section */}
          <Hero 
            onStartInspection={() => scrollToSection("contact")} 
            onTryAIAdvisor={() => scrollToSection("ai-advisor")} 
          />

          {/* AI Pest Advisor Section */}
          <AIPestAdvisor onPreFillRequest={handlePreFillRequest} />

          {/* Services Section */}
          <Services onSelectService={handleSelectService} />

          {/* How It Works Section */}
          <HowItWorks />

          {/* Pricing Section */}
          <Pricing onSelectPackage={handleSelectPackage} />

          {/* Lead Capture Form Section */}
          <ContactForm 
            preFillPest={preFillPest} 
            preFillDesc={preFillDesc}
            onLeadSubmitted={() => {
              // Can optionally trigger metrics sync or log success
            }}
          />
        </main>
      ) : (
        /* CRM Leads Dashboard */
        <AdminDashboard />
      )}

      {/* Trust & Guarantee Banner */}
      <section className="bg-blue-600 py-10 text-white" id="guarantee-ribbon">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="bg-white/10 p-3 rounded-full shrink-0">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm">30-Day Guarantee</h4>
                <p className="text-xs text-blue-100 mt-0.5">Not 100% pest free? We return and spray again for free.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 border-y md:border-y-0 md:border-x border-blue-500/50 py-6 md:py-0 md:px-8">
              <div className="bg-white/10 p-3 rounded-full shrink-0">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm">Pet & Child Safe</h4>
                <p className="text-xs text-blue-100 mt-0.5">Certified eco-safe botanical barriers. Odorless & zero-toxicity.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="bg-white/10 p-3 rounded-full shrink-0">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm">2-Hour Lead Guarantee</h4>
                <p className="text-xs text-blue-100 mt-0.5">We review, diagnose, and dispatch a technician within 2 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12">
          {/* Brand block */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white p-2.5 rounded-xl">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold text-white tracking-tight">Aroimakka</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Leading the Bangkok metropolitan region in safe, eco-friendly, and scientifically precise entomological pest barriers. Keeping your homes clean, safe, and wholesome.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4 text-xs">
            <h4 className="text-slate-200 font-bold uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">General Insect Control</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">Rodent Exclusion & Management</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">Termite Colony Baiting</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">Post-Infestation Disinfection</button></li>
            </ul>
          </div>

          {/* Legal / Policy */}
          <div className="space-y-4 text-xs">
            <h4 className="text-slate-200 font-bold uppercase tracking-wider">Company Guarantees</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2"><Check className="h-3 w-3 text-blue-500" /> Licensed Pest Applicators</li>
              <li className="flex items-center gap-2"><Check className="h-3 w-3 text-blue-500" /> FDA Grade Botanical Sprays</li>
              <li className="flex items-center gap-2"><Check className="h-3 w-3 text-blue-500" /> Standard 30-Day Retreat Cover</li>
              <li className="flex items-center gap-2"><Check className="h-3 w-3 text-blue-500" /> Zero Chemical Residue</li>
            </ul>
          </div>

          {/* Quick Contact info */}
          <div className="space-y-4 text-xs text-slate-500 leading-relaxed">
            <h4 className="text-slate-200 font-bold uppercase tracking-wider">Contact Detail</h4>
            <p>
              <strong>Aroimakka HQ</strong><br />
              112 Sukhumvit Soi 21, Watthana<br />
              Bangkok 10110, Thailand
            </p>
            <p>
              <strong>Tel:</strong> 02-555-1234<br />
              <strong>Email:</strong> quote@aroimakka.com
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-[11px] text-slate-600">
          <p>© {new Date().getFullYear()} Aroimakka Pest Control. All rights reserved. Bangkok, Thailand.</p>
          <p className="mt-1">Designed with non-toxic, pet-safe, and environmentally conscious solutions.</p>
        </div>
      </footer>
    </div>
  );
}

