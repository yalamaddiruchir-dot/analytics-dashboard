import React from 'react';
import { Loader2 } from 'lucide-react';

const ChartCard = ({ title, subtitle, children, isLoading }) => {
  return (
    <div className="glass-card p-6 rounded-2xl relative overflow-hidden flex flex-col min-h-[350px] border border-white/5">
      <div className="mb-6">
        <h3 className="text-sm font-bold text-white tracking-wide font-display">{title}</h3>
        {subtitle && <p className="text-[10px] text-gray-500 font-medium mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex-1 min-h-0 relative flex items-center justify-center">
        {isLoading ? (
          <div className="absolute inset-0 z-10 bg-darkBg/30 backdrop-blur-xs flex flex-col items-center justify-center">
            <Loader2 className="text-accentCyan animate-spin mb-2" size={24} />
            <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Calculating metrics...</span>
          </div>
        ) : null}
        
        <div className="w-full h-full">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ChartCard;
