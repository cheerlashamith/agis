import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  ShieldCheck, 
  Truck, 
  Activity, 
  MapPin, 
  AlertTriangle,
  TrendingUp,
  Clock,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: '08:00', crisis: 10, logistics: 40 },
  { name: '10:00', crisis: 12, logistics: 45 },
  { name: '12:00', crisis: 25, logistics: 30 },
  { name: '14:00', crisis: 15, logistics: 55 },
  { name: '16:00', crisis: 8, logistics: 70 },
  { name: '18:00', crisis: 12, logistics: 65 },
];

const Dashboard = () => {
  const { t, i18n } = useTranslation();
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">{t('dashboard.overview')}</h2>
          <p className="text-slate-500 mt-1">{t('dashboard.real_time_status')}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
           <Clock className="w-4 h-4" />
           <span>{t('dashboard.last_sync', { time: t('common.minutes_ago', { count: 2 }) })}</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
            title={t('dashboard.metrics.hospitality_safety')} 
            value={(98.2).toLocaleString(i18n.language) + '%'} 
            change="+0.4%" 
            icon={ShieldCheck} 
            trend="up"
            color="emerald"
            t={t}
        />
        <MetricCard 
            title={t('dashboard.metrics.logistics_efficiency')} 
            value={(84.1).toLocaleString(i18n.language) + '%'} 
            change="-2.1%" 
            icon={Truck} 
            trend="down"
            color="blue"
            t={t}
        />
        <MetricCard 
            title={t('dashboard.metrics.active_incidents')} 
            value={(14).toLocaleString(i18n.language)} 
            change="+2" 
            icon={AlertTriangle} 
            trend="up"
            color="amber"
            t={t}
        />
        <MetricCard 
            title={t('dashboard.metrics.ai_confidence')} 
            value={(94).toLocaleString(i18n.language) + '%'} 
            change={t('common.stable')} 
            icon={Activity} 
            trend="neutral"
            color="indigo"
            t={t}
        />
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 dashboard-card p-6">
           <div className="flex items-center justify-between mb-6">
              <h3 className="card-title mb-0">{t('dashboard.charts.coordination')}</h3>
              <div className="flex items-center gap-4 text-[11px] font-bold">
                <div className="flex items-center gap-1.5 uppercase">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-600"></div>
                    <span className="text-slate-500 tracking-tight">{t('dashboard.charts.logistics_flow')}</span>
                </div>
                <div className="flex items-center gap-1.5 uppercase">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <span className="text-slate-500 tracking-tight">{t('dashboard.charts.crisis_intensity')}</span>
                </div>
              </div>
           </div>
           <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                <defs>
                    <linearGradient id="colorLogistics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0052CC" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0052CC" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCrisis" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748B', fontWeight: 600 }}
                    dy={10}
                />
                <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748B', fontWeight: 600 }}
                />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Area 
                    type="monotone" 
                    dataKey="logistics" 
                    stroke="#0052CC" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorLogistics)" 
                />
                <Area 
                    type="monotone" 
                    dataKey="crisis" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorCrisis)" 
                />
                </AreaChart>
            </ResponsiveContainer>
           </div>
        </div>

        <div className="dashboard-card p-6 flex flex-col">
            <h3 className="card-title">{t('dashboard.charts.risk_distribution')}</h3>
            <div className="flex-1 space-y-6">
                {[
                    { key: 'asia_pacific', risk: 78, color: 'bg-amber-500' },
                    { key: 'north_america', risk: 34, color: 'bg-emerald-500' },
                    { key: 'europe', risk: 52, color: 'bg-brand-500' },
                    { key: 'middle_east', risk: 89, color: 'bg-rose-500' }
                ].map((item) => (
                    <div key={item.key} className="space-y-2">
                        <div className="flex items-center justify-between text-[13px]">
                            <span className="font-bold text-slate-700">{t(`data.regions.${item.key}`)}</span>
                            <span className="text-slate-400 font-mono font-bold">{item.risk}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-surface-100 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${item.risk}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className={cn("h-full rounded-full", item.color)}
                            />
                        </div>
                    </div>
                ))}
            </div>
            <button className="mt-8 w-full py-2.5 text-[11px] font-bold text-brand-600 bg-brand-50 rounded-md hover:bg-brand-100 transition-colors uppercase tracking-wider">
                {t('dashboard.charts.view_risk_map')}
            </button>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="dashboard-card p-6">
            <h3 className="card-title flex items-center gap-2">
                <Activity className="w-4 h-4 text-brand-600" />
                {t('dashboard.ai_triage.title')}
            </h3>
            <div className="space-y-4">
                {[
                    { id: 1, key: 'log1', time: t('common.minutes_ago', { count: 2 }), result: 'success' },
                    { id: 2, key: 'log2', time: t('common.minutes_ago', { count: 14 }), result: 'active' },
                    { id: 3, key: 'log3', time: t('common.minutes_ago', { count: 22 }), result: 'resolved' },
                ].map((log) => (
                    <div key={log.id} className="p-4 bg-surface-50 rounded-lg border border-surface-200 hover:border-brand-200 transition-colors cursor-pointer group">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="font-bold text-[13px] group-hover:text-brand-600 transition-all uppercase tracking-tight">
                                    {t(`dashboard.ai_triage.logs.${log.key}.action`)}
                                </p>
                                <p className="text-[11px] text-slate-500 font-medium mt-1">
                                    {t(`dashboard.ai_triage.logs.${log.key}.details`)}
                                </p>
                            </div>
                            <div className="text-right">
                                <span className="text-[10px] font-bold text-slate-400 block mb-1 uppercase">{log.time}</span>
                                <span className={cn(
                                    "status-badge",
                                    log.result === 'success' ? "status-badge-success" :
                                    log.result === 'active' ? "status-badge-danger" : "status-badge-warning"
                                )}>
                                    {t(`data.status.${log.result}`)}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="dashboard-card p-6">
             <h3 className="card-title flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-600" />
                {t('dashboard.global_status.title')}
            </h3>
            <div className="h-[280px] bg-brand-50 rounded-lg border border-brand-100 relative overflow-hidden flex items-center justify-center">
                {/* Mock Map Background */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0052CC_0.8px,transparent_0.8px)] [background-size:32px_32px]"></div>
                <div className="text-center z-10 p-8">
                     <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest mb-4">{t('dashboard.global_status.interactive_node')}</p>
                     <div className="flex gap-4 justify-center">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-brand-100 shadow-sm">
                             <MapPin className="text-brand-600 w-4 h-4" />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-brand-100 shadow-sm">
                             <TrendingUp className="text-brand-600 w-4 h-4" />
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, change, icon: Icon, trend, color, t }: any) => {
  const colorMap: any = {
    brand: 'border-l-brand-600 text-brand-600 bg-brand-50',
    emerald: 'border-l-emerald-600 text-emerald-600 bg-emerald-50',
    blue: 'border-l-blue-600 text-blue-600 bg-blue-50',
    amber: 'border-l-amber-600 text-amber-600 bg-amber-50',
    rose: 'border-l-rose-600 text-rose-600 bg-rose-50',
    indigo: 'border-l-indigo-600 text-indigo-600 bg-indigo-50',
  };

  return (
    <div className="dashboard-card p-5 border-l-4 group hover:scale-[1.02] transition-all">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</p>
          <p className="text-2xl font-display font-bold text-slate-900 mt-1">{value}</p>
        </div>
        <div className={cn("p-2 rounded-lg transition-transform group-hover:rotate-12", colorMap[color])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span className={cn(
          "text-xs font-bold px-1.5 py-0.5 rounded",
          trend === 'up' ? "bg-emerald-100 text-emerald-700 font-display" : 
          trend === 'down' ? "bg-rose-100 text-rose-700 font-display" : "bg-slate-100 text-slate-600"
        )}>
          {change}
        </span>
        <span className="text-xs text-slate-400">{t('dashboard.metrics.vs_last_24h')}</span>
      </div>
    </div>
  );
};

export default Dashboard;
