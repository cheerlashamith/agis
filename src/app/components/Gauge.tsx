import React from 'react';

interface GaugeProps {
  value: number;
  color?: string;
  showLabels?: boolean;
  min?: string;
  max?: string;
}

export const Gauge: React.FC<GaugeProps> = ({
  value,
  color = '#ef4d23',
  showLabels = false,
  min = '0',
  max = '100',
}) => {
  const ticks = 40;
  const activeTicks = Math.round((value / 100) * ticks);
  const radius = 80;
  const innerRadius = radius - 10;
  const centerX = 100;
  const centerY = 100;

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        viewBox="0 0 200 120"
        className="w-full max-w-[260px] drop-shadow-sm"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ticks */}
        {Array.from({ length: ticks }).map((_, i) => {
          // Angle from 180 degrees (π) to 360 degrees (2π)
          const angle = Math.PI + (i / (ticks - 1)) * Math.PI;
          const x1 = centerX + innerRadius * Math.cos(angle);
          const y1 = centerY + innerRadius * Math.sin(angle);
          const x2 = centerX + radius * Math.cos(angle);
          const y2 = centerY + radius * Math.sin(angle);

          const isActive = i < activeTicks;

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isActive ? color : '#d4d4d8'}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}

        {/* Center Text */}
        <text
          x={centerX}
          y={centerY + 5}
          textAnchor="middle"
          className="fill-slate-900"
          style={{ fontSize: '22px', fontWeight: 600 }}
        >
          {value}%
        </text>
      </svg>

      {showLabels && (
        <div className="flex w-full max-w-[200px] justify-between text-[11px] font-medium text-neutral-500 mt-1">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  );
};
