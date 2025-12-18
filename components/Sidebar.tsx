
import React from 'react';
import { AppSection } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  activeSection: AppSection;
  onSectionChange: (section: AppSection) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSectionChange }) => {
  const menuItems = [
    { id: AppSection.DASHBOARD, label: 'Dashboard', icon: <ICONS.Chart /> },
    { id: AppSection.MARKETPLACE, label: 'Marketplace', icon: <ICONS.Bolt /> },
    { id: AppSection.NETWORK_MAP, label: 'Network Map', icon: <ICONS.Globe /> },
    { id: AppSection.INSIGHTS, label: 'Karmic AI', icon: <ICONS.Sparkles /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-black font-display tracking-tighter text-yellow-500 flex items-center gap-2">
          <span className="p-1 bg-yellow-500 text-slate-900 rounded">KW</span>
          ELECTRIUM
        </h1>
        <p className="text-[10px] text-slate-500 font-medium uppercase tracking-[0.2em] mt-1">Karmic Winds Network</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeSection === item.id
                ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            {item.icon}
            <span className="font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <p className="text-xs text-slate-400 font-medium mb-1">Grid Balance</p>
          <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
            <div className="bg-yellow-500 h-full w-[72%]" />
          </div>
          <p className="text-[10px] text-right text-yellow-500 mt-1 font-bold">72.4% Stable</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
