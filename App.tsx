
import React, { useState, useEffect, useMemo } from 'react';
import { AppSection, EnergyAsset, NetworkStats, Transaction } from './types';
import Sidebar from './components/Sidebar';
import StatCard from './components/StatCard';
import EnergyChart from './components/EnergyChart';
import { ICONS } from './constants';
import { getEnergyInsights } from './services/geminiService';

const INDIAN_ASSETS: EnergyAsset[] = [
  { id: 'in-1', type: 'Bus', name: 'Delhi DTC Electric - DL1P 4022', location: { lat: 28.6139, lng: 77.2090 }, storedEnergy: 250, surplusAvailable: 112, pricePerKWh: 0.65, efficiency: 92, lastSync: '1m ago' },
  { id: 'in-2', type: 'Truck', name: 'Tata Ultra E-Cargo - Mumbai Hub', location: { lat: 19.0760, lng: 72.8777 }, storedEnergy: 400, surplusAvailable: 185, pricePerKWh: 0.72, efficiency: 88, lastSync: '30s ago' },
  { id: 'in-3', type: 'Van', name: 'Bengaluru Grocers - KA03 EH 882', location: { lat: 12.9716, lng: 77.5946 }, storedEnergy: 85, surplusAvailable: 22, pricePerKWh: 0.85, efficiency: 95, lastSync: '5m ago' },
  { id: 'in-4', type: 'Passenger', name: 'Ola S1 Fleet - Hyderabad', location: { lat: 17.3850, lng: 78.4867 }, storedEnergy: 4.2, surplusAvailable: 1.5, pricePerKWh: 1.10, efficiency: 98, lastSync: '12m ago' },
  { id: 'in-5', type: 'Bus', name: 'KSRTC Airavat EV - Mysore Route', location: { lat: 12.2958, lng: 76.6394 }, storedEnergy: 300, surplusAvailable: 98, pricePerKWh: 0.68, efficiency: 91, lastSync: '3m ago' },
  { id: 'in-6', type: 'Truck', name: 'Reliance Logistics - Chennai Port', location: { lat: 13.0827, lng: 80.2707 }, storedEnergy: 500, surplusAvailable: 240, pricePerKWh: 0.75, efficiency: 87, lastSync: '10s ago' },
  { id: 'in-7', type: 'Van', name: 'BigBasket Delivery - Kolkata Central', location: { lat: 22.5726, lng: 88.3639 }, storedEnergy: 90, surplusAvailable: 45, pricePerKWh: 0.80, efficiency: 94, lastSync: '4m ago' },
  { id: 'in-8', type: 'Bus', name: 'PMPML e-Bus - Pune City', location: { lat: 18.5204, lng: 73.8567 }, storedEnergy: 280, surplusAvailable: 105, pricePerKWh: 0.62, efficiency: 93, lastSync: '2m ago' },
  { id: 'in-9', type: 'Passenger', name: 'BluSmart EV - NCR Core', location: { lat: 28.4595, lng: 77.0266 }, storedEnergy: 60, surplusAvailable: 25, pricePerKWh: 0.95, efficiency: 96, lastSync: '1m ago' },
  { id: 'in-10', type: 'Truck', name: 'E-Cart Logistics - Ahmedabad Zone', location: { lat: 23.0225, lng: 72.5714 }, storedEnergy: 350, surplusAvailable: 120, pricePerKWh: 0.70, efficiency: 89, lastSync: '6m ago' },
  { id: 'in-11', type: 'Bus', name: 'BMTC Electric - Electronic City', location: { lat: 12.8399, lng: 77.6770 }, storedEnergy: 270, surplusAvailable: 88, pricePerKWh: 0.74, efficiency: 92, lastSync: '2m ago' },
  { id: 'in-12', type: 'Van', name: 'Swiggy Instamart - Jaipur Hub', location: { lat: 26.9124, lng: 75.7873 }, storedEnergy: 75, surplusAvailable: 32, pricePerKWh: 0.82, efficiency: 94, lastSync: '8m ago' },
];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.DASHBOARD);
  const [assets, setAssets] = useState<EnergyAsset[]>(INDIAN_ASSETS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userCredits, setUserCredits] = useState(15000);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [stats, setStats] = useState<NetworkStats>({
    totalRecovered: 45280.4,
    activeNodes: 842,
    gridSavings: 12450,
    carbonReduced: 32100,
  });
  const [insights, setInsights] = useState<string>("Initializing network analysis for Indian subcontinent...");
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const [hoveredAsset, setHoveredAsset] = useState<EnergyAsset | null>(null);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoadingInsights(true);
      const text = await getEnergyInsights(assets, stats);
      setInsights(text || "No insights available at this moment.");
      setIsLoadingInsights(false);
    };
    fetchInsights();
  }, [stats.activeNodes]);

  const handlePurchase = async (asset: EnergyAsset) => {
    if (asset.surplusAvailable <= 0) return;
    const amountToBuy = Math.min(10, asset.surplusAvailable);
    const cost = amountToBuy * asset.pricePerKWh;
    if (userCredits < cost) {
      alert("Insufficient credits.");
      return;
    }
    setIsProcessing(asset.id);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      assetId: asset.id,
      buyerName: "Network Admin",
      amount: amountToBuy,
      cost: cost,
      timestamp: new Date().toLocaleTimeString(),
    };
    setAssets(prev => prev.map(a => a.id === asset.id ? { ...a, surplusAvailable: a.surplusAvailable - amountToBuy } : a));
    setTransactions(prev => [newTransaction, ...prev].slice(0, 10));
    setUserCredits(prev => prev - cost);
    setStats(prev => ({ ...prev, totalRecovered: prev.totalRecovered + amountToBuy, gridSavings: prev.gridSavings + (amountToBuy * 0.15) }));
    setIsProcessing(null);
  };

  const mapCoords = useMemo(() => {
    // Optimized projection for a simplified SVG container
    // India Bounding Box: 68E to 98E, 8N to 38N
    return assets.map(a => {
      const x = ((a.location.lng - 68) / (98 - 68)) * 100;
      const y = 100 - ((a.location.lat - 8) / (38 - 8)) * 100;
      return { ...a, x, y };
    });
  }, [assets]);

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Network Recovery (IN)" value={stats.totalRecovered.toLocaleString(undefined, { maximumFractionDigits: 1 })} subValue="kWh" icon={<ICONS.Bolt />} trend={{ value: '18%', isUp: true }} />
        <StatCard label="Active Fleet Nodes" value={stats.activeNodes} subValue="Nodes" icon={<ICONS.Globe />} trend={{ value: '+42', isUp: true }} />
        <StatCard label="Wallet Balance" value={userCredits.toLocaleString(undefined, { maximumFractionDigits: 0 })} subValue="CR" icon={<ICONS.Chart />} trend={{ value: '850', isUp: false }} />
        <StatCard label="National CO2 Offset" value={(stats.carbonReduced / 1000).toFixed(1)} subValue="tonnes" icon={<ICONS.Bolt />} trend={{ value: '24%', isUp: true }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <EnergyChart />
        </div>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 flex flex-col h-full backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-lg">
              <ICONS.Sparkles />
            </div>
            <h3 className="text-lg font-bold">Bharat Energy Advisor</h3>
          </div>
          <div className="flex-1 overflow-auto">
            {isLoadingInsights ? (
              <div className="flex items-center justify-center h-full gap-2 text-slate-500">
                <div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
                Syncing with Subcontinent nodes...
              </div>
            ) : (
              <p className="text-slate-300 leading-relaxed text-sm whitespace-pre-wrap italic">
                "{insights}"
              </p>
            )}
          </div>
          <button onClick={() => setActiveSection(AppSection.INSIGHTS)} className="mt-6 w-full py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded-xl text-sm font-semibold transition-colors border border-yellow-500/20">
            View Regional Analytics
          </button>
        </div>
      </div>
    </div>
  );

  const renderMarketplace = () => (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold font-display">Indian Energy Exchange</h2>
          <p className="text-slate-400 mt-1">Trading surplus from India's growing electric transport corridors.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl flex items-center gap-3">
             <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Credits</span>
             <span className="text-yellow-500 font-black font-display text-lg">{userCredits.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {assets.map(asset => (
          <div key={asset.id} className={`bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 hover:border-yellow-500/30 transition-all group relative overflow-hidden ${isProcessing === asset.id ? 'opacity-70 grayscale' : ''}`}>
            {isProcessing === asset.id && (
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
                <div className="w-8 h-8 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500">Processing Trade...</span>
              </div>
            )}
            <div className="flex justify-between items-start mb-4">
              <span className="px-2 py-1 bg-slate-700 text-[10px] font-bold uppercase rounded text-slate-300">{asset.type}</span>
              <span className="text-yellow-500 font-bold">{asset.pricePerKWh} <span className="text-[10px] text-slate-500 uppercase font-medium">cr/kWh</span></span>
            </div>
            <h4 className="font-bold text-lg mb-1 truncate leading-tight">{asset.name}</h4>
            <p className="text-[10px] text-slate-500 mb-4 flex items-center gap-1 uppercase font-bold tracking-wider">
              <span className={`w-2 h-2 rounded-full animate-pulse ${asset.surplusAvailable > 0 ? 'bg-green-500' : 'bg-red-500'}`}></span>
              {asset.surplusAvailable > 0 ? 'Live' : 'Exhausted'} · {asset.lastSync}
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-[11px] uppercase font-bold">
                <span className="text-slate-500">Cap Available</span>
                <span className="text-slate-100">{asset.surplusAvailable.toFixed(1)} kWh</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                <div className={`h-full transition-all duration-700 ease-out ${asset.surplusAvailable < 10 ? 'bg-red-500' : 'bg-yellow-500'}`} style={{ width: `${(asset.surplusAvailable / asset.storedEnergy) * 100}%` }} />
              </div>
              <div className="flex justify-between text-[11px] uppercase font-bold">
                <span className="text-slate-500">Node Latency</span>
                <span className="text-green-500">Normal</span>
              </div>
            </div>
            <button disabled={asset.surplusAvailable <= 0 || !!isProcessing} onClick={() => handlePurchase(asset)} className={`w-full py-3 rounded-xl font-black uppercase tracking-widest text-xs transition-all transform ${asset.surplusAvailable > 0 ? 'bg-yellow-500 hover:bg-yellow-400 text-slate-900 group-hover:scale-[1.02] shadow-xl shadow-yellow-500/10' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}>
              {asset.surplusAvailable > 0 ? 'Secure 10 kWh' : 'Node Depleted'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderNetworkMap = () => (
    <div className="h-[calc(100vh-200px)] flex flex-col space-y-4">
      <div className="flex justify-between items-center px-2">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight">Indian Subcontinent Grid</h2>
          <p className="text-slate-400 text-sm">Real-time mobile micro-power plant telemetry across major metros.</p>
        </div>
        <div className="flex items-center gap-4 bg-slate-800/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-700 shadow-xl">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-yellow-500 rounded-full shadow-[0_0_8px_#eab308]"></span>
            <span className="text-[10px] font-black uppercase text-slate-300">Surplus High</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444]"></span>
            <span className="text-[10px] font-black uppercase text-slate-300">Surplus Low</span>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-slate-950 border border-slate-800 rounded-[2.5rem] relative overflow-hidden group shadow-inner">
        {/* Futuristic Map Overlay Layer */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                {/* A simplified stylized path for India boundary to anchor the map visually */}
                <path 
                    d="M30,10 L45,10 L55,15 L70,30 L75,50 L60,85 L50,95 L40,85 L25,40 L20,30 Z" 
                    fill="none" 
                    stroke="#334155" 
                    strokeWidth="0.5" 
                    className="opacity-40"
                />
                <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="0.1" />
            </svg>
        </div>

        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        {/* Map Assets Container */}
        <div className="absolute inset-0">
          {mapCoords.map((asset, index) => (
            <div 
              key={asset.id}
              className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all hover:z-50 group/node"
              style={{ left: `${asset.x}%`, top: `${asset.y}%` }}
              onMouseEnter={() => setHoveredAsset(asset)}
              onMouseLeave={() => setHoveredAsset(null)}
              onClick={() => { setActiveSection(AppSection.MARKETPLACE) }}
            >
              {/* Dynamic Energy Aura */}
              <div className={`absolute inset-0 scale-[4] opacity-20 rounded-full animate-pulse transition-colors duration-1000 ${asset.surplusAvailable > 50 ? 'bg-yellow-500 shadow-[0_0_20px_#eab308]' : 'bg-red-500 shadow-[0_0_20px_#ef4444]'}`}></div>
              <div className={`absolute inset-0 scale-[8] opacity-5 rounded-full animate-ping duration-[3000ms] ${asset.surplusAvailable > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
              
              {/* Node Core */}
              <div className={`relative w-5 h-5 rounded-full border-[3px] border-slate-900 shadow-2xl transition-all duration-300 group-hover/node:scale-150 ${asset.surplusAvailable > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}>
                 <div className="absolute inset-0 bg-white/20 rounded-full blur-[1px]"></div>
              </div>

              {/* Node Label (Persistent or Hover) */}
              <div className="absolute top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover/node:opacity-100 transition-opacity bg-slate-900/90 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-lg whitespace-nowrap shadow-2xl">
                 <p className="text-[10px] font-black text-white uppercase tracking-tighter">{asset.name.split('-')[0]}</p>
                 <p className="text-[9px] text-yellow-500 font-bold">{asset.surplusAvailable.toFixed(1)} kWh Available</p>
              </div>
            </div>
          ))}

          {/* Simulated Wind/Energy Flow Lines (Between specific major metros) */}
          <svg className="absolute inset-0 pointer-events-none w-full h-full opacity-30">
             <defs>
                <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#eab308" stopOpacity="0" />
                    <stop offset="50%" stopColor="#eab308" stopOpacity="1" />
                    <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
                </linearGradient>
             </defs>
             {/* Delhi to Mumbai flow */}
             <path d="M75,25 Q60,50 72,70" fill="none" stroke="url(#flowGrad)" strokeWidth="1" strokeDasharray="5,15" className="animate-[dash_20s_linear_infinite]" />
             {/* Mumbai to Bengaluru flow */}
             <path d="M72,70 Q75,80 77,90" fill="none" stroke="url(#flowGrad)" strokeWidth="1" strokeDasharray="10,20" className="animate-[dash_15s_linear_infinite]" />
          </svg>
        </div>

        {/* Floating Tooltip Anchor */}
        {hoveredAsset && (
            <div 
              className="absolute pointer-events-none z-[100] bg-slate-900/95 backdrop-blur-xl border border-yellow-500/30 p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] w-56 transition-all duration-300 animate-in fade-in zoom-in-95"
              style={{ left: `calc(${mapCoords.find(a => a.id === hoveredAsset.id)?.x}% + 30px)`, top: `calc(${mapCoords.find(a => a.id === hoveredAsset.id)?.y}% - 40px)` }}
            >
                <div className="flex justify-between items-start mb-3">
                  <span className="px-1.5 py-0.5 bg-yellow-500 text-slate-950 text-[9px] font-black uppercase rounded">{hoveredAsset.type}</span>
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{hoveredAsset.lastSync}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-2 leading-tight">{hoveredAsset.name}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Surplus</span>
                    <span className="text-yellow-500 font-black text-xs">{hoveredAsset.surplusAvailable.toFixed(1)} kWh</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-yellow-500 h-full shadow-[0_0_10px_#eab308]" style={{ width: `${(hoveredAsset.surplusAvailable / hoveredAsset.storedEnergy) * 100}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Yield Alpha</span>
                    <span className="text-green-500 font-black text-xs">{(hoveredAsset.efficiency / 10).toFixed(1)}x</span>
                  </div>
                </div>
            </div>
        )}

        {/* Map Legend Overlay */}
        <div className="absolute bottom-8 left-8 p-6 bg-slate-900/90 backdrop-blur-2xl border border-slate-800 rounded-3xl shadow-2xl max-w-xs">
          <h4 className="text-[11px] font-black text-yellow-500 uppercase tracking-widest mb-4">Bharat Subcontinent Zones</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-10">
              <span className="text-xs font-bold text-slate-300">Northern Corridor (NCR)</span>
              <span className="text-[10px] font-black px-2 py-0.5 bg-yellow-500/10 text-yellow-500 rounded border border-yellow-500/20 uppercase">Critical</span>
            </div>
            <div className="flex items-center justify-between gap-10">
              <span className="text-xs font-bold text-slate-300">Western Hub (MH/GJ)</span>
              <span className="text-[10px] font-black px-2 py-0.5 bg-blue-500/10 text-blue-500 rounded border border-blue-500/20 uppercase">Saturated</span>
            </div>
            <div className="flex items-center justify-between gap-10">
              <span className="text-xs font-bold text-slate-300">Southern Grid (KA/TN)</span>
              <span className="text-[10px] font-black px-2 py-0.5 bg-green-500/10 text-green-500 rounded border border-green-500/20 uppercase">Optimal</span>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-3">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Satellite link active: G-STATION 04</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case AppSection.DASHBOARD: return renderDashboard();
      case AppSection.MARKETPLACE: return renderMarketplace();
      case AppSection.NETWORK_MAP: return renderNetworkMap();
      case AppSection.INSIGHTS: return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-right-4 duration-500 pb-12">
          <div className="p-8 bg-slate-800/40 border border-yellow-500/20 rounded-3xl backdrop-blur-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <ICONS.Bolt />
             </div>
             <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-yellow-500 text-slate-900 rounded-2xl shadow-[0_0_30px_rgba(234,179,8,0.2)]">
                  <ICONS.Sparkles />
                </div>
                <div>
                  <h2 className="text-3xl font-black font-display tracking-tight">Karmic Intelligence Report</h2>
                  <p className="text-yellow-500/70 font-medium uppercase tracking-widest text-[10px]">Regional Protocol v2.5.Bharat</p>
                </div>
             </div>
             <div className="prose prose-invert max-w-none">
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-700/50 mb-6">
                  <h4 className="text-yellow-500 mb-2 uppercase tracking-widest text-[10px] font-bold">National Synopsis</h4>
                  <p className="text-lg leading-relaxed text-slate-200">{insights}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-700/20 rounded-xl border border-slate-700/30">
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase mb-2">Bharat Grid Health</h5>
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-green-400">96.8%</div>
                      <div className="flex-1 bg-slate-700 h-2 rounded-full"><div className="w-[96%] bg-green-400 h-full rounded-full shadow-[0_0_10px_rgba(74,222,128,0.3)]"></div></div>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-700/20 rounded-xl border border-slate-700/30">
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase mb-2">Alpha Recovery Yield</h5>
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-yellow-500">+22.4%</div>
                      <div className="flex-1 bg-slate-700 h-2 rounded-full"><div className="w-[82%] bg-yellow-500 h-full rounded-full shadow-[0_0_10px_rgba(234,179,8,0.3)]"></div></div>
                    </div>
                  </div>
                </div>
                <div className="mt-8 p-6 border-t border-slate-700/50">
                  <h4 className="text-slate-100 font-bold mb-4 uppercase tracking-widest text-xs">Recent Regional Trades</h4>
                  <div className="space-y-3">
                    {transactions.slice(0, 5).map(tx => (
                      <div key={tx.id} className="flex justify-between items-center text-sm p-3 bg-slate-900/30 rounded-lg border border-slate-800">
                        <span className="font-bold text-slate-300">{assets.find(a => a.id === tx.assetId)?.name}</span>
                        <span className="text-yellow-500 font-bold">{tx.amount} kWh @ {tx.cost.toFixed(1)} CR</span>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        </div>
      );
      default: return renderDashboard();
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0b1121] text-slate-50">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Karmic Winds Network System</h1>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold font-display tracking-tight uppercase">
                {activeSection.charAt(0).toUpperCase() + activeSection.slice(1).replace('_', ' ')}
              </h2>
              <span className="px-2 py-0.5 bg-green-500/10 text-green-500 text-[10px] font-bold rounded uppercase tracking-widest border border-green-500/20">Operational</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black text-slate-500 uppercase">Credits</p>
              <p className="text-lg font-black font-display text-yellow-500">{userCredits.toLocaleString()}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-yellow-500 to-yellow-200 p-0.5 shadow-2xl shadow-yellow-500/20 group cursor-pointer overflow-hidden">
              <img src="https://picsum.photos/seed/indian-user/100/100" className="h-full w-full rounded-2xl object-cover border-2 border-slate-900 group-hover:scale-110 transition-transform" alt="Profile" />
            </div>
          </div>
        </header>
        {renderSection()}
      </main>
      <footer className="fixed bottom-0 right-0 p-6 pointer-events-none">
        <div className="px-5 py-2.5 bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl flex items-center gap-8 pointer-events-auto">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(234,179,8,0.6)]"></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Nodes: {stats.activeNodes}</span>
          </div>
          <div className="w-[1px] h-4 bg-slate-700"></div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Region: Asia-S-1</span>
          </div>
        </div>
      </footer>

      <style>{`
         @keyframes dash {
            to {
                stroke-dashoffset: -100;
            }
         }
      `}</style>
    </div>
  );
};

export default App;
