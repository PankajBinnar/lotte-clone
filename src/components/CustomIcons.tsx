import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
}

export const CustomIcon: React.FC<{ name: string; size?: number; className?: string }> = ({
  name,
  size = 48,
  className = "",
}) => {
  const props: IconProps = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: `transition-all duration-300 ${className}`,
  };

  switch (name) {
    // HERO Section
    case "csv-heart":
      return (
        <svg {...props}>
          {/* Hands holding a heart */}
          <path d="M12 36c2 12 12 18 20 18s18-6 20-18" />
          <path d="M18 34c2 6 6 8 14 8s12-2 14-8" />
          <path d="M26 30c-1-6-4-8-6-8s-5 3-5 5c0 6 7 11 12 13 5-2 12-7 12-13 0-2-3-5-5-5s-5 2-6 8" />
          <path d="M15 31c-3-2-5-4-5-7 0-4 4-7 8-7 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 3 8 7 0 3-2 5-5 7" />
        </svg>
      );
    case "business-globe":
      return (
        <svg {...props}>
          {/* Globe with outer nodes */}
          <circle cx="32" cy="32" r="20" />
          <path d="M32 12a20 20 0 0 0 0 40 20 20 0 0 0 0-40" />
          <path d="M12 32h40" />
          <path d="M15 20c8 3 14 8 17 12 3-4 9-9 17-12" />
          <path d="M15 44c8-3 14-8 17-12 3 4 9 9 17 12" />
          <circle cx="32" cy="12" r="3" fill="currentColor" />
          <circle cx="12" cy="32" r="3" fill="currentColor" />
          <circle cx="52" cy="32" r="3" fill="currentColor" />
          <circle cx="32" cy="52" r="3" fill="currentColor" />
        </svg>
      );
    case "about-map":
      return (
        <svg {...props}>
          {/* Map fold */}
          <path d="M14 18l12-6 12 6 12-6v34l-12 6-12-6-12 6V18z" />
          <path d="M26 12v34M38 18v34" />
          <circle cx="32" cy="28" r="4" />
          <path d="M32 32c-2 3-4 5-4 5h8s-2-2-4-5" />
        </svg>
      );

    // CSV Section
    case "csv-infants":
      return (
        <svg {...props}>
          {/* Mother and Infant */}
          <circle cx="28" cy="22" r="6" />
          <circle cx="42" cy="30" r="4" />
          <path d="M16 46c0-10 8-14 16-14 4 0 8 2 10 5" />
          <path d="M34 46c0-6 4-8 8-8 2 0 4 1 5 3" />
          <path d="M24 38c2 4 6 6 10 4" />
        </svg>
      );
    case "csv-children":
      return (
        <svg {...props}>
          {/* Children / Adolescents with a heart above */}
          <circle cx="22" cy="26" r="5" />
          <circle cx="42" cy="26" r="5" />
          <path d="M12 46c0-7 6-10 12-10 3 0 6 2 8 4" />
          <path d="M52 46c0-7-6-10-12-10-3 0-6 2-8 4" />
          <path d="M32 16c-1-2-2-3-3.5-3s-2.5 1-2.5 2c0 2.5 3.5 4.5 6 5.5 2.5-1 6-3 6-5.5 0-1-1-2-2.5-2S33 14 32 16z" />
        </svg>
      );
    case "csv-youth":
      return (
        <svg {...props}>
          {/* Youth / Person jumping or celebrating */}
          <circle cx="32" cy="18" r="6" />
          <path d="M18 32c4-2 8-4 14-4s10 2 14 4" />
          <path d="M32 28v14M22 50l10-8 10 8" />
          <path d="M14 24c4 4 6 8 8 12M50 24c-4 4-6 8-8 12" />
        </svg>
      );
    case "csv-adults":
      return (
        <svg {...props}>
          {/* A middle-aged man / walking person */}
          <circle cx="32" cy="18" r="5" />
          <path d="M32 23c-4 0-8 4-8 10v10M32 23c4 0 6 4 6 10v6" />
          <path d="M28 43v9M36 39v13" />
          <path d="M44 48l-6-6-2-4" />
        </svg>
      );
    case "csv-etc":
      return (
        <svg {...props}>
          {/* Hands holding a heart (Etc) */}
          <path d="M20 38c4-6 8-8 12-8s8 2 12 8" />
          <path d="M16 46c4-12 12-14 16-14s12 2 16 12" />
          <path d="M32 28c-1.5-2-3-3-4.5-3s-2.5 1-2.5 2c0 2.5 3.5 4.5 7 5.5 3.5-1 7-3 7-5.5 0-1-1-2-2.5-2S33.5 26 32 28z" />
        </svg>
      );

    // BUSINESS Section
    case "biz-food":
      return (
        <svg {...props}>
          {/* Food: Fork, knife, spoon */}
          <path d="M22 16v12M22 28v16M18 16c0 6 1 8 4 8s4-2 4-8M22 16v4" /> {/* Fork */}
          <path d="M32 16v28M30 16h4" /> {/* Line spacer / Knife */}
          <path d="M42 28c0-8-4-12-4-12s-4 4-4 12 4 8 4 8v16M42 28v2" /> {/* Spoon */}
        </svg>
      );
    case "biz-retail":
      return (
        <svg {...props}>
          {/* Retail: Whiteboard chart */}
          <rect x="14" y="14" width="36" height="26" rx="2" />
          <path d="M24 40v10M40 40v10M20 50h24M20 28l8-6 8 8 10-8" />
          <circle cx="46" cy="22" r="2" fill="currentColor" />
        </svg>
      );
    case "biz-chemical":
      return (
        <svg {...props}>
          {/* Chemical/Construction/Manufacturing: Blueprint drafting */}
          <path d="M12 12h40v40H12z" />
          <path d="M18 18l28 28M42 18L18 42" />
          <path d="M12 24h32v8H12M24 12v32h8V12" />
        </svg>
      );
    case "biz-tourism":
      return (
        <svg {...props}>
          {/* Compass */}
          <circle cx="32" cy="32" r="22" />
          <path d="M32 16l4 12-4 4-4-4z" fill="currentColor" opacity="0.3" />
          <path d="M32 16l4 12-4 4-4-4z" />
          <path d="M32 48l-4-12 4-4 4 4z" />
          <circle cx="32" cy="32" r="2" fill="currentColor" />
        </svg>
      );

    // ESG Section
    case "esg-leaf":
      return (
        <svg {...props}>
          {/* Lotte ESG leaf inside circle */}
          <circle cx="32" cy="32" r="22" />
          <path d="M32 18c-8 0-14 6-14 14s6 14 14 14 14-6 14-14-6-14-14-14zm0 24c-5.5 0-10-4.5-10-10s4.5-10 10-10c3 0 6 1.5 8 4M32 22v10m0 0l6 6" />
        </svg>
      );
    case "esg-report":
      return (
        <svg {...props}>
          {/* Sustainability Report */}
          <path d="M16 12h24l12 12v28H16z" />
          <path d="M40 12v12h12" />
          <path d="M22 24h10M22 32h20M22 40h20" />
        </svg>
      );
    case "esg-eval":
      return (
        <svg {...props}>
          {/* ESG Evaluation Balance Scale */}
          <path d="M32 14v36M18 50h28M20 20h24" />
          {/* Left scale */}
          <path d="M20 20L12 36h16z" />
          <circle cx="20" cy="36" r="1" fill="currentColor" />
          {/* Right scale */}
          <path d="M44 20l-8 16h16z" />
          <circle cx="44" cy="36" r="1" fill="currentColor" />
        </svg>
      );
    case "esg-news":
      return (
        <svg {...props}>
          {/* ESG News sheet and mic */}
          <rect x="12" y="16" width="30" height="34" rx="2" />
          <path d="M18 24h18M18 32h10M18 40h10" />
          {/* Mic */}
          <rect x="46" y="24" width="6" height="14" rx="3" />
          <path d="M43 31a6 6 0 0 0 12 0" />
          <path d="M49 37v7M45 44h8" />
        </svg>
      );

    default:
      return null;
  }
};
