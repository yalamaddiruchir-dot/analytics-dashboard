import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, growth, icon: Icon, sparkline = [], format = 'number' }) => {
  const isPositive = growth >= 0;

  // Format value helper
  const formatValue = (val) => {
    if (format === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
      }).format(val);
    }
    if (format === 'percentage') {
      return `${val.toFixed(1)}%`;
    }
    return new Intl.NumberFormat('en-US').format(val);
  };

  // Inline SVG Sparkline calculation
  const generateSparklinePath = () => {
    if (!sparkline || sparkline.length < 2) return '';
    const width = 80;
    const height = 24;
    const min = Math.min(...sparkline);
    const max = Math.max(...sparkline);
    const range = max - min === 0 ? 1 : max - min;

    const points = sparkline.map((val, idx) => {
      const x = (idx / (sparkline.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 4) - 2; // Keep 2px padding top/bottom
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    return `M ${points.join(' L ')}`;
  };

  const sparklinePath = generateSparklinePath();

  return (
    <div className="glass-card glass-card-hover p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between min-h-[120px]">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-accentCyan/3 blur-[35px] pointer-events-none"></div>

      <div className="flex items-start justify-between">
        <span className="text-xxs font-bold text-gray-500 uppercase tracking-widest font-sans">{title}</span>
        <div className="bg-white/[0.03] p-2 rounded-lg text-gray-400 border border-white/5">
          <Icon size={14} className="text-accentCyan" />
        </div>
      </div>

      <div className="flex items-end justify-between mt-4">
        <div>
          <h3 className="text-2xl font-extrabold text-white tracking-tight leading-none mb-1.5 font-display">
            {formatValue(value)}
          </h3>
          <div className="flex items-center gap-1">
            <span className={`flex items-center text-[10px] font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isPositive ? <ArrowUpRight size={10} className="stroke-[3]" /> : <ArrowDownRight size={10} className="stroke-[3]" />}
              {Math.abs(growth)}%
            </span>
            <span className="text-[9px] text-gray-500 font-medium uppercase tracking-wider">vs last period</span>
          </div>
        </div>

        {/* Tiny Sparkline Chart */}
        {sparklinePath && (
          <div className="sparkline-hover pb-1">
            <svg width="80" height="24" className="overflow-visible">
              <defs>
                <linearGradient id={`gradient-${title.replace(/\s+/g, '-')}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={sparklinePath}
                fill="none"
                stroke={isPositive ? '#00f2fe' : '#f43f5e'}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Optional Fill Path */}
              <path
                d={`${sparklinePath} L 80,24 L 0,24 Z`}
                fill={`url(#gradient-${title.replace(/\s+/g, '-')})`}
                stroke="none"
                opacity="0.7"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
