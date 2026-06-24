import { Calendar, Search, ShieldAlert, CheckCircle } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Schedule a Visit",
    description: "Book a free, zero-obligation inspection via our online scheduler form or directly by phone.",
    icon: Calendar,
    bgColor: "bg-blue-50 text-blue-600 border-blue-100",
    tip: "Receive confirmation within 5 minutes."
  },
  {
    number: "02",
    title: "Expert Inspection",
    description: "An expert technician audits your foundations, identifies nesting colonies, and tracks crawl entry-ways.",
    icon: Search,
    bgColor: "bg-amber-50 text-amber-600 border-amber-100",
    tip: "Takes approximately 30-45 minutes."
  },
  {
    number: "03",
    title: "Targeted Treatment",
    description: "We deploy child & pet-friendly active botanical agents that quickly destroy pests inside the nest walls.",
    icon: ShieldAlert,
    bgColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
    tip: "Zero odor. Safe to enter immediately."
  },
  {
    number: "04",
    title: "Ongoing Protection",
    description: "We patch structural openings, lock down the exterior barrier, and give custom tips to stay pest-free.",
    icon: CheckCircle,
    bgColor: "bg-indigo-50 text-indigo-600 border-indigo-100",
    tip: "Backed by our 30-day retreat guarantee."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-slate-50" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
            Our Method
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
            How Aroimakka Works
          </h2>
          <p className="text-slate-600 leading-relaxed text-base">
            No guesswork. No messy residues. Just direct, biological elimination in four simple steps designed to restore safety to your home or company.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative" id="timeline-container">
          {/* Decorative Connecting Horizontal Bar (Desktop Only) */}
          <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-[1px] bg-slate-200 z-0"></div>

          {STEPS.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx}
                className="relative bg-white border border-slate-100/80 rounded-3xl p-6.5 shadow-sm hover:shadow-md transition-shadow z-10 flex flex-col justify-between"
                id={`timeline-step-${idx}`}
              >
                <div className="space-y-6">
                  {/* Step Header Indicator */}
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-2xl border ${step.bgColor}`}>
                      <IconComp className="h-5.5 w-5.5" />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-slate-200 leading-none">
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Body */}
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-base text-blue-900">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Micro Tip Banner */}
                <div className="mt-5 pt-4 border-t border-slate-50 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0"></span>
                  <span>{step.tip}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
