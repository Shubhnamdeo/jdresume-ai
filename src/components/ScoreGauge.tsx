import React from 'react';

interface ScoreGaugeProps {
  score: number;
  grade: string;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, grade }) => {
  const radius = 56;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const colorConfig =
    clamped >= 80
      ? { stroke: '#10b981', text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' }
      : clamped >= 65
        ? { stroke: '#4f46e5', text: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' }
        : clamped >= 45
          ? { stroke: '#f59e0b', text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' }
          : { stroke: '#ef4444', text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg className="h-36 w-36 -rotate-90 transform" viewBox="0 0 132 132">
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="transparent"
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
          />
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="transparent"
            stroke={colorConfig.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-4xl font-extrabold tracking-tight text-slate-900">
            {clamped}
          </span>
          <span className="text-xs font-medium text-slate-400">out of 100</span>
        </div>
      </div>

      <span
        className={`mt-2 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${colorConfig.bg} ${colorConfig.text} ${colorConfig.border}`}
      >
        {grade}
      </span>
    </div>
  );
};
