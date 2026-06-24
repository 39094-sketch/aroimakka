import { useState } from "react";
import { Check, Info, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { PestType } from "../types";

interface PricingProps {
  onSelectPackage: (packageName: string, pestType: PestType) => void;
}

const PACKAGES = [
  {
    id: "quick_fix",
    title: "The Quick Fix",
    tagline: "One-Time Emergency Response",
    basePrice: 149,
    priceSuffix: "treatment",
    description: "Perfect for a sudden insect sighting or single nest eradication. Includes a 30-day retreat guarantee.",
    recommended: false,
    color: "blue",
    bgClass: "bg-white border-slate-200",
    headerBg: "bg-slate-50",
    buttonClass: "bg-blue-700 text-white hover:bg-blue-800 shadow-sm",
    badge: null,
    features: [
      "Targeted perimeter eco-barrier spray",
      "Nest-elimination bait placement",
      "Odorless, safe & pet-friendly products",
      "Full structural vulnerability inspection",
      "30-Day Re-treatment Guarantee",
      "Technician report within 24 hours"
    ],
    defaultPest: "Insects" as PestType
  },
  {
    id: "shield",
    title: "The Shield",
    tagline: "Year-Round Quarterly Protection",
    basePrice: 39,
    priceSuffix: "month",
    description: "Four scheduled seasonal visits per year to keep rats and bugs away from your property year-round.",
    recommended: true,
    color: "orange",
    bgClass: "bg-blue-50 border-blue-200 shadow-lg shadow-blue-500/5 ring-1 ring-blue-500/10",
    headerBg: "bg-blue-100/30",
    buttonClass: "bg-orange-500 text-white hover:bg-orange-600 shadow-md shadow-orange-500/10",
    badge: "Most Popular",
    features: [
      "4 scheduled expert visits per year",
      "Permanent external protective ring",
      "Full rat & rodent exclusion check",
      "Priority same-day dispatch",
      "Ongoing structural seals & tips",
      "Continuous Guarantee: Free emergency callouts",
      "Termite activity monitoring loops"
    ],
    defaultPest: "Insects" as PestType
  },
  {
    id: "fort_knox",
    title: "The Fort Knox",
    tagline: "Premium Commercial Defence",
    priceText: "Custom",
    priceSuffix: "quote",
    description: "Industrial scale security for restaurants, cafes, hotels, warehouses, and corporate facilities.",
    recommended: false,
    color: "blue",
    bgClass: "bg-white border-slate-200",
    headerBg: "bg-slate-50",
    buttonClass: "bg-blue-700 text-white hover:bg-blue-800 shadow-sm",
    badge: "Enterprise",
    features: [
      "Twelve monthly thorough sweeps",
      "Official audit-ready health documentation",
      "24/7 priority emergency callouts",
      "Tamper-resistant external heavy bait traps",
      "Odorless structural eco-sanitation",
      "Dedicated account manager",
      "Comprehensive warranty support"
    ],
    defaultPest: "Other" as PestType
  }
];

export default function Pricing({ onSelectPackage }: PricingProps) {
  const [propertySize, setPropertySize] = useState<number>(1500); // in sq ft
  const [propertyType, setPropertyType] = useState<"residential" | "commercial">("residential");

  // Simple pricing factor based on size
  const getMultiplier = (size: number) => {
    if (size < 1200) return 0.9;
    if (size > 3000) return 1.4;
    if (size > 2000) return 1.2;
    return 1.0;
  };

  const calculateQuickFixEst = () => {
    return Math.round(149 * getMultiplier(propertySize));
  };

  const calculateShieldEst = () => {
    return Math.round(39 * getMultiplier(propertySize));
  };

  return (
    <section className="py-20 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">
            Fair Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-blue-900 tracking-tight">
            Transparent, Protection-Focused Packages
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed text-base">
            Choose from a quick single intervention or join hundreds of homeowners relying on our continuous quarterly shield. Zero hidden fees.
          </p>
        </div>

        {/* Dynamic Property size Cost Estimator */}
        <div className="max-w-3xl mx-auto mb-16 bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6" id="pricing-estimator">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-slate-950 text-base flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-blue-600" />
                <span>Estimate My Treatment Cost</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Adjust property size slider to estimate approximate costs.
              </p>
            </div>

            {/* Selector */}
            <div className="flex bg-white rounded-xl p-1 border border-slate-200 shrink-0 self-start sm:self-center">
              <button
                onClick={() => setPropertyType("residential")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  propertyType === "residential" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
                }`}
                id="estimator-type-residential"
              >
                Residential
              </button>
              <button
                onClick={() => setPropertyType("commercial")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  propertyType === "commercial" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
                }`}
                id="estimator-type-commercial"
              >
                Commercial
              </button>
            </div>
          </div>

          {/* Slider */}
          {propertyType === "residential" ? (
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                <span>Property Area: {propertySize.toLocaleString()} sq ft</span>
                <span className="text-xs text-slate-400">
                  {propertySize < 1200 ? "Compact Home / Condo" : propertySize > 2500 ? "Grand Estate / Villa" : "Standard Family Home"}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={propertySize}
                onChange={(e) => setPropertySize(Number(e.target.value))}
                className="w-full accent-blue-600 bg-slate-200 rounded-lg appearance-none h-2 cursor-pointer"
                id="estimator-size-slider"
              />
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200/60 text-center">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Quick Fix Est.</span>
                  <span className="font-display font-bold text-lg text-slate-800">${calculateQuickFixEst()}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Shield Quarterly Est.</span>
                  <span className="font-display font-bold text-lg text-emerald-600">${calculateShieldEst()}/mo</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="text-xs text-blue-800 leading-relaxed">
                <strong>Commercial properties</strong> (restaurants, warehouses, production lines) require bespoke inspections due to stringent hazard controls and audit mandates. We recommend booking a free on-site survey below.
              </div>
            </div>
          )}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch" id="pricing-cards-container">
          {PACKAGES.map((pkg) => {
            const isShield = pkg.id === "shield";
            const currentPrice = pkg.priceText 
              ? pkg.priceText 
              : pkg.id === "quick_fix" 
                ? (propertyType === "residential" ? calculateQuickFixEst() : pkg.basePrice)
                : (propertyType === "residential" ? calculateShieldEst() : pkg.basePrice);

            return (
              <div 
                key={pkg.id}
                className={`flex flex-col justify-between border rounded-3.5xl overflow-hidden transition-all duration-300 relative ${pkg.bgClass} hover:shadow-md`}
                id={`pricing-card-${pkg.id}`}
              >
                {/* Popularity Badge */}
                {pkg.badge && (
                  <span className={`absolute top-4.5 right-4.5 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                    isShield ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-800"
                  }`}>
                    {pkg.badge}
                  </span>
                )}

                {/* Card Top Header */}
                <div className={`p-6 sm:p-8 space-y-4 border-b border-slate-50 ${pkg.headerBg}`}>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase">
                      {pkg.tagline}
                    </span>
                    <h3 className="font-display text-2xl font-extrabold text-blue-900 leading-tight">
                      {pkg.title}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-slate-400 text-lg font-semibold">$</span>
                    <span className="font-display text-4xl sm:text-5xl font-black text-blue-950 tracking-tight">
                      {currentPrice}
                    </span>
                    <span className="text-xs text-slate-400 font-medium ml-1">
                      / {pkg.priceSuffix}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed pt-1">
                    {pkg.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="p-6 sm:p-8 flex-grow space-y-6">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    What's included:
                  </span>
                  <ul className="space-y-3.5">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                        <div className={`p-0.5 rounded-full shrink-0 mt-0.5 ${
                          isShield ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                        }`}>
                          <Check className="h-3.5 w-3.5" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div className="p-6 sm:p-8 bg-slate-50/50 border-t border-slate-50">
                  <button
                    onClick={() => onSelectPackage(pkg.title, pkg.defaultPest)}
                    className={`w-full flex items-center justify-center gap-2 font-semibold px-5 py-3.5 rounded-xl cursor-pointer transition-all ${pkg.buttonClass}`}
                    id={`pricing-select-${pkg.id}`}
                  >
                    <span>Request {pkg.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
