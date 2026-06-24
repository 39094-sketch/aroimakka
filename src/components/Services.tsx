import { useState } from "react";
import { Bug, Lock, Shield, Sparkles, Check, ArrowRight, X } from "lucide-react";
import { PestType } from "../types";

interface ServicesProps {
  onSelectService: (pestType: PestType) => void;
}

const SERVICES_DATA = [
  {
    id: "insects",
    pestType: "Insects" as PestType,
    title: "General Insect Control",
    description: "Targeted treatment for ants, cockroaches, mosquitoes, and bed bugs using eco-friendly, odorless sprays.",
    longDescription: "Our general insect treatment eliminates annoying, invasive crawlers from deep inside cracks, plumbing outlets, and nesting sites. We apply safe, micro-encapsulated water-based barriers that last for weeks, but are completely safe for dogs, cats, and indoor garden plants.",
    icon: Bug,
    features: [
      "Targeted ant & cockroach gel baits",
      "Perimeter eco-barrier spray application",
      "Larvicide mosquito harbor treatment",
      "Odorless, non-staining botanical sprays"
    ],
    signs: ["Spotted active files/trails", "Shed skins or egg capsules", "Sweet sticky residue on counters"],
    colorTheme: "text-blue-600 bg-blue-50 border-blue-100"
  },
  {
    id: "rodents",
    pestType: "Rats" as PestType,
    title: "Rodent Management",
    description: "Specialized rat and mouse exclusion, secure non-toxic trapping, and long-term entry point sealing.",
    longDescription: "Rats carry pathogens and damage home insulation/cabling. Our multi-tiered approach identifies entryways (such as pipe inlets or eaves) and locks them down. We use professional bait stations and humane trapping systems to clear rodents quickly and keep them out forever.",
    icon: Lock,
    features: [
      "Comprehensive structural entry audit",
      "Steel mesh and concrete exclusion seal",
      "Tamper-proof child/pet safe traps",
      "Activity tracking & nesting cleanup"
    ],
    signs: ["Scratching noises in ceilings", "Chewed drywall or wiring casings", "Dark smudge stains near baseboards"],
    colorTheme: "text-amber-600 bg-amber-50 border-amber-100"
  },
  {
    id: "termites",
    pestType: "Termites" as PestType,
    title: "Termite Protection",
    description: "Soil treatment and specialized baiting systems to safeguard your building structure and foundation.",
    longDescription: "Termites consume timber structures silently. Aroimakka installs structural defense rings around your home. We use non-disruptive soil injection treatments and monitoring bait stations that eliminate the colony at its source without destroying your landscaping.",
    icon: Shield,
    features: [
      "Subterranean termite moisture scans",
      "Termiticide non-repellent soil injection",
      "Colony-elimination active bait tubes",
      "Periodic certified safety reports"
    ],
    signs: ["Mud shelter tubes on crawl walls", "Hollow-sounding timber trim", "Discarded lace-like insect wings"],
    colorTheme: "text-emerald-600 bg-emerald-50 border-emerald-100"
  },
  {
    id: "disinfection",
    pestType: "Disinfection" as PestType,
    title: "Disinfection Services",
    description: "Deep sanitization of crawlspaces, lofts, or areas affected by pest droppings, urine, or nesting.",
    longDescription: "After pests are removed, lingering biological contaminants pose health risks. Our team sterilizes active spaces using hospital-grade, food-safe sanitizers. We eliminate bacteria, viral particles, and pheromones that attract future pests.",
    icon: Sparkles,
    features: [
      "Broad-spectrum pathogen sanitization",
      "Odor removal & pheromone masking",
      "Safe nest debris clearance & bag-out",
      "Eco-friendly misting & surface fogging"
    ],
    signs: ["Lingering stale or musky odors", "Leftover nest fragments/droppings", "Post-treatment secondary cleanings"],
    colorTheme: "text-indigo-600 bg-indigo-50 border-indigo-100"
  }
];

export default function Services({ onSelectService }: ServicesProps) {
  const [activeDetails, setActiveDetails] = useState<typeof SERVICES_DATA[0] | null>(null);

  const handleBookClick = (pestType: PestType) => {
    onSelectService(pestType);
    setActiveDetails(null);
  };

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
            What We Do
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
            Our Pest Elimination Services
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed text-base">
            Safe. Rigorous. Fast. We use the latest biological science to eliminate pest threats at the root while keeping your family and pets completely out of harm's way.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" id="services-grid">
          {SERVICES_DATA.map((service) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.id}
                className="group flex flex-col justify-between bg-white border border-slate-100 hover:border-blue-200 rounded-3xl p-6.5 shadow-sm hover:shadow-md transition-all duration-300"
                id={`service-card-${service.id}`}
              >
                <div className="space-y-5">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-2xl border ${service.colorTheme} transition-transform group-hover:scale-105`}>
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-slate-900">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-5 border-t border-slate-50 flex items-center justify-between">
                  <button
                    onClick={() => setActiveDetails(service)}
                    className="text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    id={`service-learn-more-${service.id}`}
                  >
                    <span>Learn Treatment</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    onClick={() => handleBookClick(service.pestType)}
                    className="text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    id={`service-book-btn-${service.id}`}
                  >
                    Select
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Service Detail Modal Overlay */}
        {activeDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in" id="service-detail-modal">
            <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-scale-up">
              
              {/* Modal Header */}
              <div className="px-6 py-5 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${activeDetails.colorTheme}`}>
                    <activeDetails.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    {activeDetails.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveDetails(null)}
                  className="p-1.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  id="close-modal-btn"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Scroll Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Service Breakdown</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {activeDetails.longDescription}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Key Features */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Aroimakka Approach</h4>
                    <ul className="space-y-2">
                      {activeDetails.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                          <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Warning Signs */}
                  <div className="space-y-3 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                    <h4 className="text-xs font-bold text-amber-600 uppercase tracking-wider">Common Red Flags</h4>
                    <ul className="space-y-2">
                      {activeDetails.signs.map((sign, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5"></span>
                          <span>{sign}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4.5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-between items-center">
                <span className="text-xs text-slate-500">
                  Includes free 30-day retreat guarantee
                </span>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveDetails(null)}
                    className="flex-grow sm:flex-grow-0 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                    id="modal-cancel-btn"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => handleBookClick(activeDetails.pestType)}
                    className="flex-grow sm:flex-grow-0 px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-sm font-medium transition-colors cursor-pointer shadow-sm shadow-blue-700/10"
                    id="modal-confirm-btn"
                  >
                    Select Service
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
