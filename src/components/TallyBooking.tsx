import React, { useEffect } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

interface TallyBookingProps {
  contactPhone: string;
  contactEmail: string;
}

export default function TallyBooking({ contactPhone, contactEmail }: TallyBookingProps) {
  useEffect(() => {
    // Load Tally Embed script
    const scriptSrc = "https://tally.so/widgets/embed.js";
    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);

    const loadTally = () => {
      // @ts-ignore
      if (typeof Tally !== "undefined") {
        // @ts-ignore
        Tally.loadEmbeds();
      } else {
        document.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((el) => {
          const iframe = el as HTMLIFrameElement;
          if (iframe.dataset.tallySrc) {
            iframe.src = iframe.dataset.tallySrc;
          }
        });
      }
    };

    if (existingScript) {
      loadTally();
    } else {
      const script = document.createElement("script");
      script.src = scriptSrc;
      script.async = true;
      script.onload = loadTally;
      script.onerror = loadTally;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section 
      id="book-free-site-visit" 
      className="bg-white py-16 px-4 border-b border-gray-150 scroll-mt-6"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header section designed beautifully */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-[#0D47A1] font-black text-xs px-3.5 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
            ✨ EASY SECURE BOOKING • आसान और सुरक्षित
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 mt-3 tracking-tight">
            बुक फ्री साइट विजिट (Book Free Site Visit)
          </h2>
          <p className="text-gray-500 text-sm md:text-base mt-2 font-medium">
            अपनी छत के लिए मुफ्त सोलर परामर्श प्राप्त करें। नीचे दिए गए फ़ॉर्म को भरें।
          </p>
        </div>

        {/* Tally Iframe container with high-finish styling */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden min-h-[920px]">
          <iframe
            id="tally-iframe"
            data-tally-src="https://tally.so/r/gDg9r4"
            src="https://tally.so/r/gDg9r4" // Fallback to immediate load
            loading="lazy"
            width="100%"
            height="900"
            style={{ border: "none", width: "100%", height: "900px", display: "block" }}
            title="Book Free Site Visit"
          ></iframe>
        </div>

        {/* Corporate Coordinates below form */}
        <div className="border-t border-gray-100 pt-8 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-600">
          <div className="flex gap-2.5 items-start">
            <div className="p-2 bg-[#0D47A1]/5 rounded-lg text-[#0D47A1] shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-gray-950 block mb-0.5">Corporate Office</span>
              <p className="font-medium leading-relaxed text-gray-500">Shree Solar Solution, Nohar, Dist. Hanumangarh, Rajasthan</p>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <div className="p-2 bg-[#0D47A1]/5 rounded-lg text-[#0D47A1] shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-gray-950 block mb-0.5">Mobile Contact</span>
              <p className="font-mono text-gray-500">{contactPhone}</p>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <div className="p-2 bg-[#0D47A1]/5 rounded-lg text-[#0D47A1] shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-gray-950 block mb-0.5">Official Email</span>
              <p className="font-mono text-gray-500">{contactEmail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
