import { Shield, LayoutDashboard, Home, PhoneCall } from "lucide-react";

interface NavbarProps {
  currentView: 'customer' | 'admin';
  setView: (view: 'customer' | 'admin') => void;
}

export default function Navbar({ currentView, setView }: NavbarProps) {
  const handleScrollTo = (id: string) => {
    setView('customer');
    // Allow React state transition to complete before scrolling
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand */}
          <button 
            onClick={() => setView('customer')}
            className="flex items-center gap-3 group text-left cursor-pointer"
            id="nav-logo"
          >
            <div className="bg-blue-700 text-white p-2.5 rounded-xl shadow-md shadow-blue-200 group-hover:bg-blue-800 transition-colors">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <span className="font-display text-2xl font-black tracking-tight text-blue-900 italic block leading-tight">
                Aroimakka
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">
                Professional Pest Control
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {currentView === 'customer' ? (
              <>
                <button 
                  onClick={() => handleScrollTo('services')}
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                  id="nav-link-services"
                >
                  Services
                </button>
                <button 
                  onClick={() => handleScrollTo('ai-advisor')}
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                  id="nav-link-ai"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  AI Advisor
                </button>
                <button 
                  onClick={() => handleScrollTo('how-it-works')}
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                  id="nav-link-process"
                >
                  Our Process
                </button>
                <button 
                  onClick={() => handleScrollTo('pricing')}
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                  id="nav-link-pricing"
                >
                  Pricing
                </button>
                <button 
                  onClick={() => handleScrollTo('contact')}
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                  id="nav-link-contact"
                >
                  Request Quote
                </button>
              </>
            ) : (
              <button 
                onClick={() => setView('customer')}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-2 cursor-pointer"
                id="nav-link-back-home"
              >
                <Home className="h-4 w-4" />
                Back to Website
              </button>
            )}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            {/* Quick Phone CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href="tel:025551234" 
                className="text-sm font-extrabold text-blue-700 underline hover:text-blue-800"
                id="header-phone-cta"
              >
                Call: 02-555-1234
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo("contact");
                }}
                className="px-5 py-2 bg-orange-500 text-white text-xs font-bold rounded-xl shadow-sm hover:bg-orange-600 uppercase tracking-wider transition-colors cursor-pointer"
                id="header-emergency-cta"
              >
                Emergency Call-Out
              </a>
            </div>

            {/* Portal Toggle Button */}
            <button
              onClick={() => setView(currentView === 'customer' ? 'admin' : 'customer')}
              className={`flex items-center gap-2 px-4.5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm cursor-pointer ${
                currentView === 'admin' 
                  ? 'bg-slate-900 text-white hover:bg-slate-800' 
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-100'
              }`}
              id="admin-portal-toggle"
            >
              {currentView === 'customer' ? (
                <>
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Business Portal</span>
                </>
              ) : (
                <>
                  <Home className="h-4 w-4" />
                  <span>View Landing Page</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
