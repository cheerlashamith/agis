import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  History, 
  BarChart, 
  Clock, 
  Filter, 
  Download,
  AlertTriangle,
  CheckCircle2,
  Info,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart as RechartsBar, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const timelineData = [
  { day: 'Mon', incidents: 4, logistics: 24, efficiency: 82 },
  { day: 'Tue', incidents: 2, logistics: 32, efficiency: 88 },
  { day: 'Wed', incidents: 8, logistics: 18, efficiency: 74 },
  { day: 'Thu', incidents: 3, logistics: 42, efficiency: 91 },
  { day: 'Fri', incidents: 5, logistics: 38, efficiency: 85 },
  { day: 'Sat', incidents: 1, logistics: 15, efficiency: 94 },
  { day: 'Sun', incidents: 2, logistics: 12, efficiency: 96 },
];

const Analytics = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">{t('analytics.title')}</h2>
           <p className="text-slate-500 mt-1">{t('analytics.desc')}</p>
        </div>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                <Filter className="w-4 h-4" /> {t('analytics.filter')}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-bold hover:bg-brand-700 transition-colors shadow-md shadow-brand-100">
                <Download className="w-4 h-4" /> {t('analytics.export')}
            </button>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 dashboard-card p-6">
            <h3 className="card-title flex items-center gap-2">
                <BarChart className="text-brand-600 w-4 h-4" />
                {t('analytics.efficiency')}
            </h3>
            <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsBar data={timelineData}>
                         <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                         <XAxis 
                            dataKey="day" 
                            axisLine={{ stroke: '#CBD5E1' }} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }} 
                            tickFormatter={(val) => t(`common.days_short.${val.toLowerCase()}`)}
                         />
                         <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }} 
                            tickFormatter={(val) => val.toLocaleString(i18n.language)}
                         />
                         <Tooltip 
                            cursor={{ fill: 'rgba(0, 82, 204, 0.05)' }} 
                            contentStyle={{ borderRadius: '4px', border: '1px solid #E2E8F0', padding: '8px' }}
                            itemStyle={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}
                            labelStyle={{ fontSize: '10px', fontWeight: 900, marginBottom: '4px' }}
                            formatter={(val: any) => [val.toLocaleString(i18n.language), ""]}
                            labelFormatter={(label) => t(`common.days_short.${label.toLowerCase()}`)}
                         />
                         <Bar dataKey="efficiency" radius={[2, 2, 0, 0]}>
                            {timelineData.map((entry, index) => (
                                <Cell key={index} fill={entry.efficiency < 80 ? '#F43F5E' : '#0052CC'} />
                            ))}
                         </Bar>
                    </RechartsBar>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 p-4 bg-brand-50 rounded-lg flex items-start gap-4 border border-brand-100">
                 <Info className="w-4 h-4 text-brand-600 mt-1" />
                 <div>
                    <p className="text-[12px] font-bold text-brand-900 uppercase tracking-tight">{t('analytics.insight.title')}</p>
                    <p className="text-[11px] text-brand-700/80 mt-1 font-medium leading-relaxed italic">{t('analytics.insight.desc')}</p>
                 </div>
            </div>
        </div>

        <div className="dashboard-card p-6">
             <h3 className="card-title flex items-center gap-2">
                <Filter className="text-brand-600 w-4 h-4" />
                {t('analytics.weighting')}
             </h3>
             <div className="space-y-6 pt-4">
                {[
                    { key: 'critical', value: 12, color: 'bg-red-500', icon: AlertTriangle },
                    { key: 'high', value: 24, color: 'bg-amber-500', icon: Clock },
                    { key: 'standard', value: 64, color: 'bg-brand-600', icon: Info },
                ].map(item => (
                    <div key={item.key} className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <item.icon className="w-3.5 h-3.5 text-slate-400" />
                                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{t(`analytics.thresholds.${item.key}`)}</span>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-slate-900">{(item.value).toLocaleString(i18n.language)}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-surface-100 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${item.value}%` }}
                                className={cn("h-full", item.color)}
                            />
                        </div>
                    </div>
                ))}
             </div>
             
             <div className="mt-12 border-t border-surface-200 pt-6">
                <div className="p-4 rounded border border-brand-100 bg-brand-50 flex items-center justify-between group cursor-pointer hover:bg-brand-100 transition-colors">
                    <div>
                        <p className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">{t('analytics.strategy.title')}</p>
                        <p className="text-brand-700/60 text-[9px] font-bold uppercase">{t('analytics.strategy.report')}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-brand-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
             </div>
        </div>
      </div>

      {/* Incident Timeline Feed */}
      <div className="dashboard-card overflow-hidden">
        <div className="px-6 py-4 border-b border-surface-200 flex items-center justify-between bg-surface-50">
            <h3 className="card-title mb-0 flex items-center gap-2">
                <History className="text-slate-400 w-4 h-4" />
                {t('analytics.log')}
            </h3>
            <span className="status-badge status-badge-success">{t('analytics.live_monitoring')}</span>
        </div>
        
        <div className="p-6">
            <div className="relative space-y-6 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-surface-200">
                {[
                    { id: 1, key: 'log1', time: '12:04 PM', icon: Clock, color: 'bg-brand-600' },
                    { id: 2, key: 'log2', time: '11:45 AM', icon: CheckCircle2, color: 'bg-emerald-500' },
                    { id: 3, key: 'log3', time: '11:30 AM', icon: Info, color: 'bg-slate-400' },
                    { id: 4, key: 'log4', time: '10:12 AM', icon: AlertTriangle, color: 'bg-red-500' },
                ].map((item) => (
                    <div key={item.id} className="relative flex items-center group">
                        <div className="flex items-center justify-center w-10 h-10 rounded bg-white border border-surface-200 text-slate-400 shadow-sm shrink-0 z-10 transition-colors group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600">
                            <item.icon className="w-4 h-4" />
                        </div>
                        <div className="ml-6 flex-1 p-4 rounded border border-surface-200 bg-white hover:border-brand-200 transition-all cursor-default">
                            <div className="flex items-center justify-between mb-1">
                                <span className="font-bold text-[13px] text-slate-900 uppercase tracking-tight">{t(`analytics.logs.${item.key}.title`)}</span>
                                <time className="font-mono text-[10px] font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                                    {item.time}
                                </time>
                            </div>
                            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1 border-l-2 border-surface-200">{t(`analytics.logs.${item.key}.type`)}</div>
                            <p className="text-[12px] text-slate-600 leading-relaxed font-medium italic opacity-80">{t(`analytics.logs.${item.key}.msg`)}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
