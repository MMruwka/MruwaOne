import React from 'react';

interface RamGaugeProps {
  percentage: number; // np. 30
  label: string
}

const RamGauge: React.FC<RamGaugeProps> = ({ percentage,label }) => {
  // 1. ZMIENIASZ TYLKO TO:
  const radius = 30; 
  const strokeWidth = 12;
  
  // 2. MATEMATYKA SAMA LICZY IDEALNY ROZMIAR (Zero paddingu!)
  const size = (radius * 2) + strokeWidth; // np. (30 * 2) + 12 = 72
  const center = size / 2; // np. 36
  const circumference = 2 * Math.PI * radius;

  const maxArcLength = circumference * 0.75; 
  const safePercentage = Math.min(Math.max(percentage, 0), 100);

  const fillLength = (safePercentage / 100) * maxArcLength;
  const emptyLength = circumference - fillLength;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl w-fit font-sans">
      
      <div className="relative flex" style={{ width: size, height: size }}>

        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform">
          <defs>
            <linearGradient id="ramGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
            </linearGradient>
          </defs>

          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#262626"
            strokeWidth={strokeWidth}
            strokeDasharray={`${maxArcLength} ${circumference - maxArcLength}`}
            transform={`rotate(135 ${center} ${center})`} 
          />

          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="url(#ramGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${fillLength} ${emptyLength}`}
            transform={`rotate(135 ${center} ${center})`}
            className="transition-all duration-700 ease-out" 
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white text-lg font-semibold tracking-wide">
            {safePercentage}%
          </span>
        </div>
      </div>

      <span className="text-gray-300 text-sm font-medium">{label}</span>
    </div>
  );
};

export default RamGauge;