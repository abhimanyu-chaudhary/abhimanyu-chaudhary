import React from "react";

interface CardProps {
  title: string;
  subtitle?: string;
  tag?: string;
  tagColor?: "cyan" | "green" | "pink";
  children: React.ReactNode;
  className?: string;
}

export default function Card({
  title,
  subtitle,
  tag,
  tagColor = "cyan",
  children,
  className = "",
}: CardProps) {
  const getTagColorClass = () => {
    switch (tagColor) {
      case "green":
        return "text-[#00ff66] border-[#00ff66]/30 bg-[#00ff66]/5";
      case "pink":
        return "text-[#ff007f] border-[#ff007f]/30 bg-[#ff007f]/5";
      default:
        return "text-[#00e5ff] border-[#00e5ff]/30 bg-[#00e5ff]/5";
    }
  };

  return (
    <div className={`cyber-panel p-6 flex flex-col justify-between relative ${className}`}>
      
      {/* Top section */}
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm font-bold text-white tracking-wider font-hud uppercase">
            {title}
          </h3>
          {tag && (
            <span className={`text-[10px] font-mono px-2 py-0.5 border rounded-sm font-bold ${getTagColorClass()}`}>
              {tag}
            </span>
          )}
        </div>
        {subtitle && (
          <div className="text-xs text-[#00e5ff]/60 font-mono mb-4">
            // {subtitle}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="text-slate-300 text-sm leading-relaxed flex-1">
        {children}
      </div>

      {/* Cyberpunk corner details */}
      <div className="absolute bottom-1.5 right-1.5 w-1 h-1 bg-[#00e5ff]/50"></div>
      <div className="absolute bottom-1.5 right-3.5 w-1 h-1 bg-[#00e5ff]/30"></div>
    </div>
  );
}
