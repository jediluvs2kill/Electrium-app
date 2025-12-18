
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isUp: boolean;
  };
}

const StatCard: React.FC<StatCardProps> = ({ label, value, subValue, icon, trend }) => {
  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-md hover:border-slate-600 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-700/30 rounded-xl text-yellow-500 border border-yellow-500/10">
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.isUp ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
            {trend.isUp ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-slate-400 text-sm font-medium">{label}</h3>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-3xl font-bold font-display tracking-tight text-slate-50">{value}</span>
          {subValue && <span className="text-xs text-slate-500 font-medium">{subValue}</span>}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
