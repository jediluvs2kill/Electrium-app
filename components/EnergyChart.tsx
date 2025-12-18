
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', generation: 400, load: 240 },
  { time: '04:00', generation: 300, load: 139 },
  { time: '08:00', generation: 800, load: 980 },
  { time: '12:00', generation: 1200, load: 800 },
  { time: '16:00', generation: 1500, load: 1100 },
  { time: '20:00', generation: 900, load: 1400 },
  { time: '23:59', generation: 500, load: 600 },
];

const EnergyChart: React.FC = () => {
  return (
    <div className="h-[350px] w-full bg-slate-800/20 border border-slate-800 rounded-2xl p-6">
      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
        Network Flow
        <span className="px-2 py-0.5 text-[10px] bg-slate-700 text-slate-300 rounded uppercase tracking-wider">Real-time</span>
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#eab308" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
          <XAxis dataKey="time" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
            itemStyle={{ fontSize: '12px', fontWeight: '600' }}
          />
          <Area type="monotone" dataKey="generation" stroke="#eab308" fillOpacity={1} fill="url(#colorGen)" strokeWidth={3} />
          <Area type="monotone" dataKey="load" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorLoad)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EnergyChart;
