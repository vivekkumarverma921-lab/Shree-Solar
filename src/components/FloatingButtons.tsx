import React from "react";
import { MessageCircle, Phone, Calendar, ArrowUp } from "lucide-react";

interface FloatingButtonsProps {
  onBookSiteVisit: () => void;
  whatsappLink: string;
  phoneLink: string;
}

export default function FloatingButtons({ onBookSiteVisit, whatsappLink, phoneLink }: FloatingButtonsProps) {
  // Simple state to let the user scroll to top as well
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="floating-buttons-container" className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end max-w-[280px]">
      {/* WhatsApp Button */}
      <a
        id="floating-btn-whatsapp"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white hover:bg-[#20ba59] active:scale-95 transition-all rounded-full shadow-lg font-bold text-xs md:text-sm group"
        style={{ textDecoration: "none" }}
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap md:max-w-xs block">
          WhatsApp Now
        </span>
        <MessageCircle className="w-5 h-5 fill-current shrink-0" />
      </a>

      {/* Call Expert Button */}
      <a
        id="floating-btn-call"
        href={phoneLink}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#FFB000] text-gray-900 hover:bg-[#e09b00] active:scale-95 transition-all rounded-full shadow-lg font-extrabold text-xs md:text-sm group"
        style={{ textDecoration: "none" }}
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap md:max-w-xs block">
          Call Expert
        </span>
        <Phone className="w-5 h-5 fill-current shrink-0" />
      </a>

      {/* Book Free Site Visit */}
      <button
        id="floating-btn-site-visit"
        onClick={onBookSiteVisit}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#0F9D58] text-white hover:bg-[#0c864a] active:scale-95 transition-all rounded-full shadow-lg font-bold text-xs md:text-sm group cursor-pointer border-none"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap md:max-w-xs block">
          Book Free Site Visit
        </span>
        <Calendar className="w-5 h-5 shrink-0" />
      </button>

      {/* Scroll to Top helper button */}
      {showScrollTop && (
        <button
          id="floating-btn-scroll-top"
          onClick={scrollToTop}
          title="Scroll back to top"
          className="flex items-center justify-center w-9 h-9 bg-slate-800/80 backdrop-blur-sm text-white hover:bg-slate-900 active:scale-90 transition-all rounded-full shadow-md cursor-pointer border border-slate-700/50"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
