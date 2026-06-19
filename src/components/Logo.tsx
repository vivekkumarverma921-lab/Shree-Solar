import React from "react";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ className = "", showTagline = false, size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: {
      container: "h-10",
      sunRadius: 18,
      hindiText: "text-xl",
      englishText: "text-xs tracking-wider",
      gap: "gap-2"
    },
    md: {
      container: "h-14",
      sunRadius: 26,
      hindiText: "text-3xl",
      englishText: "text-base tracking-[0.15em]",
      gap: "gap-3"
    },
    lg: {
      container: "h-20",
      sunRadius: 36,
      hindiText: "text-5xl",
      englishText: "text-xl tracking-[0.2em]",
      gap: "gap-4"
    }
  };

  const activeSize = sizeClasses[size];

  return (
    <div className={`inline-flex flex-col ${className}`} id="brand-logo-container">
      <div className={`flex items-center ${activeSize.gap}`}>
        {/* Combination Mark Graphic & Hindi "श्री" */}
        <div className="relative flex items-center justify-center select-none" style={{ width: activeSize.sunRadius * 2, height: activeSize.sunRadius * 2 }}>
          {/* Glowing Sun Base Behind Hindi Text (#FFC107) */}
          <svg
            className="absolute inset-0 animate-[spin_60s_linear_infinite]"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Sun Rays */}
            <circle cx="50" cy="50" r="28" fill="#FFC107" fillOpacity="0.15" />
            <circle cx="50" cy="50" r="22" fill="#FFC107" fillOpacity="0.25" />
            {/* Dynamic premium sun ray beams */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 360) / 12;
              return (
                <line
                  key={i}
                  x1="50"
                  y1="16"
                  x2="50"
                  y2="24"
                  stroke="#FFC107"
                  strokeWidth="4"
                  strokeLinecap="round"
                  transform={`rotate(${angle} 50 50)`}
                />
              );
            })}
          </svg>
          
          {/* Core Sun Disc */}
          <div className="absolute rounded-full" style={{ width: activeSize.sunRadius * 1.3, height: activeSize.sunRadius * 1.3, backgroundColor: "#FFC107", opacity: 0.12 }} />

          {/* Hindi "श्री" Text in Orange (#F57C00) in front */}
          <span 
            className={`relative font-extrabold text-[#F57C00] select-none ${activeSize.hindiText} drop-shadow-[0_2px_4px_rgba(245,124,0,0.2)]`}
            style={{ fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif" }}
          >
            श्री
          </span>
        </div>

        {/* English Text & Green Wave Layout */}
        <div className="flex flex-col justify-center">
          <div className="flex flex-col relative">
            <span className={`font-black text-[#0D47A1] leading-none tracking-wider ${activeSize.englishText}`}>
              SOLAR SOLUTION
            </span>
            
            {/* Green Wave underneath text (#4CAF50) - representing sustainable energy flow */}
            <svg 
              className="w-full h-2 mt-1" 
              viewBox="0 0 120 10" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M0 5 C 30 0, 45 10, 60 5 C 75 0, 90 10, 120 5" 
                stroke="#4CAF50" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                fill="none"
              />
              <path 
                d="M10 7 C 35 3, 50 11, 65 7 C 80 3, 95 11, 115 7" 
                stroke="#4CAF50" 
                strokeWidth="1" 
                strokeOpacity="0.4"
                strokeLinecap="round" 
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>
      
      {showTagline && (
        <span className="text-[10px] md:text-xs font-semibold text-gray-500 mt-1 uppercase tracking-[0.12em] text-left max-w-sm pl-1">
          Rooftop Solar Installation with Transparency & Trust
        </span>
      )}
    </div>
  );
}
