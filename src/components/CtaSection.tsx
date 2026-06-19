import React from "react";
import { Calendar, Phone } from "lucide-react";

interface CtaSectionProps {
  onPrimaryClick: () => void;
  phoneLink: string;
}

export default function CtaSection({ onPrimaryClick, phoneLink }: CtaSectionProps) {
  return (
    <section id="custom-cta-section" className="relative py-14 px-4 overflow-hidden bg-gradient-to-r from-[#0D47A1] via-[#1056bd] to-[#1565C0] text-white">
      {/* Visual embellishments */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-amber-400/25 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
        {/* Subtle badge */}
        <span className="inline-flex items-center gap-1.5 bg-amber-400 text-gray-900 font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
          🌟 NOHAR & BHADRA SPECIAL OFFER
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight select-none">
          Book Your Free Site Visit Today
        </h2>

        <p className="text-blue-100 text-sm sm:text-base md:text-lg max-w-3xl mx-auto font-medium leading-relaxed">
          3KW aur 5KW Solar System ke liye <strong className="text-amber-300 font-bold">FREE Roof Inspection</strong> aur Savings Estimate
        </p>

        {/* Buttons Grid */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-3">
          {/* Primary Action */}
          <button
            type="button"
            onClick={onPrimaryClick}
            id="cta-primary-btn"
            className="w-full sm:w-auto bg-[#0F9D58] hover:bg-[#0c864a] text-white font-black px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-sm md:text-base border-none"
          >
            <Calendar className="w-5 h-5" />
            <span>📍 Book Free Site Visit</span>
          </button>

          {/* Secondary Action */}
          <a
            href={phoneLink}
            id="cta-secondary-btn"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-extrabold border border-white/30 px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-sm md:text-base"
            style={{ textDecoration: "none" }}
          >
            <Phone className="w-5 h-5 text-amber-300 fill-current" />
            <span>📞 Call Now - 9166140852</span>
          </a>
        </div>
      </div>
    </section>
  );
}
