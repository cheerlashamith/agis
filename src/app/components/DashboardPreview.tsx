import React from 'react';
import { TrendingDown, TrendingUp, ChevronDown, X } from 'lucide-react';

export const DashboardPreview = () => {
  return (
    <div className="bg-[#f5f2ee] rounded-3xl p-4 sm:p-6 w-full max-w-[880px] mx-auto overflow-visible shadow-2xl mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        
        {/* Card 1 — Emergency Response Efficiency */}
        <div className="bg-white rounded-2xl p-6 flex flex-col transition-transform hover:-translate-y-1 duration-300 shadow-sm border border-neutral-100">
          <div className="flex justify-between items-center mb-6">
            <span className="text-[#ef4d23] text-[13px] font-bold uppercase tracking-wider">Active Alerts</span>
            <span className="text-neutral-500 text-[13px] font-medium">Last 24h</span>
          </div>
          
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">12</span>
            <div className="bg-orange-50 text-orange-600 rounded-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-bold">
              <TrendingUp size={10} strokeWidth={3} />
              +4 (25%)
            </div>
          </div>
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 rounded-xl">
               <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Zone A Status</div>
               <div className="text-[13px] font-bold text-slate-800">Critical Anomaly Detected</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
               <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Zone B Status</div>
               <div className="text-[13px] font-bold text-slate-800">Operational Normal</div>
            </div>
          </div>
        </div>

        {/* Card 2 — Resource Deployment Control */}
        <div className="bg-white rounded-2xl p-6 flex flex-col gap-4 transition-transform hover:-translate-y-1 duration-300 shadow-sm border border-neutral-100">
          <div className="flex flex-col gap-2">
            <label className="text-neutral-500 text-[12px] font-bold uppercase tracking-wider">System Zone</label>
            <button className="flex items-center justify-between border border-neutral-200 rounded-xl px-4 py-3 text-[14px] font-bold text-slate-700 hover:border-neutral-300 transition-colors">
              Global Network <ChevronDown size={14} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-neutral-500 text-[12px] font-bold uppercase tracking-wider">Triage Level</label>
            <button className="flex items-center justify-between border border-neutral-200 rounded-xl px-4 py-3 text-[14px] font-bold text-slate-700 hover:border-neutral-300 transition-colors">
              Critical (Level 5) <ChevronDown size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-2">
             <div className="flex flex-col gap-2">
                <label className="text-neutral-500 text-[11px] font-bold uppercase tracking-wider">Threshold</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 font-bold">%</span>
                    <input type="text" defaultValue="85" className="w-full border border-neutral-200 rounded-xl pl-7 pr-3 py-3 text-[14px] font-bold text-slate-800 focus:outline-none focus:border-[#ef4d23]" />
                </div>
             </div>
             <div className="flex flex-col gap-2">
                <label className="text-neutral-500 text-[11px] font-bold uppercase tracking-wider">Confidence</label>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 font-bold">#</span>
                    <input type="text" defaultValue="0.94" className="w-full border border-neutral-200 rounded-xl pl-7 pr-3 py-3 text-[14px] font-bold text-slate-800 focus:outline-none focus:border-[#ef4d23]" />
                </div>
             </div>
          </div>

          <div className="mt-auto pt-6">
            <button className="w-full bg-[#ef4d23] text-white rounded-xl py-3.5 text-[14px] font-bold hover:shadow-lg hover:shadow-[#ef4d23]/20 transition-all active:scale-95">Execute Deployment Plan</button>
          </div>
        </div>

        {/* Card 3 — Supply Chain Resilience */}
        <div className="bg-white rounded-2xl p-6 flex flex-col transition-transform hover:-translate-y-1 duration-300 shadow-sm border border-neutral-100">
          <div className="flex justify-between items-center mb-6">
            <span className="text-slate-400 text-[13px] font-bold uppercase tracking-wider">Logistics Health</span>
            <span className="text-neutral-500 text-[13px] font-medium">Real-time</span>
          </div>

          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">94.2%</span>
            <div className="bg-emerald-50 text-emerald-600 rounded-full px-2.5 py-1 flex items-center gap-1 text-[11px] font-bold border border-emerald-100">
              <TrendingUp size={10} strokeWidth={3} />
              Resilient
            </div>
          </div>
          
          <div className="flex-1 space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <span>Network Integrity</span>
                <span className="text-emerald-500">Optimal</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[94%]" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <span>Rerouting Load</span>
                <span className="text-[#ef4d23]">Active</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#ef4d23] w-[42%]" />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-50">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                   <span className="text-[12px] font-bold text-slate-500">Live Prediction Engine</span>
                </div>
                <div className="text-[12px] font-black text-slate-900 tracking-widest uppercase">SYS_OK</div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};
