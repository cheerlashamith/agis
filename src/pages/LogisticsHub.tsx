import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Truck, 
  Globe, 
  Search, 
  AlertTriangle, 
  ArrowRight,
  TrendingUp,
  Package,
  Calendar,
  CloudLightning,
  ChevronDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_SHIPMENTS, MOCK_ALERTS } from '../services/mockData';
import { Shipment } from '../types';
import { cn } from '../lib/utils';

const LogisticsHub = () => {
  const { t, i18n } = useTranslation();
  const [shipments] = useState<Shipment[]>(MOCK_SHIPMENTS);
  const [activeAlerts] = useState(MOCK_ALERTS);
  const [filter, setFilter] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delayed': return 'bg-rose-500';
      case 'delivered': return 'bg-emerald-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Globe className="text-brand-600 w-8 h-8" />
            {t('logistics.title')}
           </h2>
           <p className="text-slate-500 mt-1">{t('logistics.active_vessels', { count: shipments.length })}</p>
        </div>
        
        <div className="flex items-center gap-3">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder={t('logistics.search_placeholder')} 
                    className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 w-64 shadow-sm"
                />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 shadow-sm hover:bg-slate-50 transition-colors">
                <Calendar className="w-4 h-4" />
                {new Date().toLocaleDateString(i18n.language, { month: 'long', year: 'numeric' }).toUpperCase()}
                <ChevronDown className="w-4 h-4" />
            </button>
        </div>
      </div>

      {/* Hero: Analytics & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Risk Alerts Feed */}
         <div className="dashboard-card p-6 border-l-4 border-l-amber-500">
            <div className="flex items-center justify-between mb-4">
                <h3 className="card-title mb-0 flex items-center gap-2">
                    <AlertTriangle className="text-amber-500 w-4 h-4" />
                    {t('logistics.alerts.critical')}
                </h3>
                <span className="status-badge status-badge-warning">
                    {t('logistics.alerts.new_count', { count: activeAlerts.length })}
                </span>
            </div>
            <div className="space-y-3">
                {activeAlerts.map(alert => (
                    <div key={alert.id} className="p-3 bg-surface-50 rounded-lg border border-surface-200">
                        <div className="flex items-center gap-2 mb-1">
                            <CloudLightning className="w-3.5 h-3.5 text-amber-600" />
                            <span className="text-[12px] font-bold text-slate-900 uppercase tracking-tight">{t(`data.incident_types.${alert.type}`)}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium mb-2">{t(`data.messages.${alert.message}`)}</p>
                        <button className="flex items-center gap-1.5 text-[10px] font-bold text-brand-600 hover:gap-2 transition-all uppercase tracking-widest">
                            {t('logistics.alerts.review_reroute')} <ArrowRight className="w-3 h-3" />
                        </button>
                    </div>
                ))}
            </div>
         </div>

         {/* Efficiency Stats */}
         <div className="dashboard-card p-6 lg:col-span-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 h-full">
                <div className="flex-1 md:border-r border-surface-200 md:pr-6">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t('logistics.stats.transit_accuracy')}</p>
                    <div className="flex items-end gap-2">
                        <span className="text-4xl font-display font-bold text-slate-900">92.4%</span>
                        <span className="text-[11px] font-bold text-emerald-600 mb-1.5 uppercase">{t('logistics.stats.trend')}</span>
                    </div>
                    <div className="mt-4 h-12 w-full flex items-end gap-1 px-1">
                        {[40, 60, 45, 70, 50, 90, 80, 75, 85, 92].map((h, i) => (
                            <div key={i} className="flex-1 bg-brand-50 rounded-t-sm hover:bg-brand-500 transition-colors" style={{ height: `${h}%` }}></div>
                        ))}
                    </div>
                </div>
                <div className="flex-1 md:pl-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t('logistics.stats.avg_lead_time')}</p>
                             <p className="text-xl font-display font-bold text-slate-900">{(14.2).toLocaleString(i18n.language)} {t('common.days')}</p>
                        </div>
                        <div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t('logistics.stats.risk_exposure')}</p>
                             <p className="text-xl font-display font-bold text-amber-600">{t('data.status.moderate')}</p>
                        </div>
                        <div className="col-span-2 pt-2">
                            <button className="w-full py-2.5 bg-brand-600 text-white rounded-md text-[11px] font-bold uppercase tracking-widest hover:bg-brand-700 transition-all flex items-center justify-center gap-2">
                                <TrendingUp className="w-4 h-4" />
                                {t('logistics.stats.initiate_prediction')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </div>

      {/* Main Table: Shipments */}
      <div className="dashboard-card overflow-hidden">
        <div className="px-6 py-4 border-b border-surface-200 flex items-center justify-between bg-surface-50">
            <h3 className="card-title mb-0">{t('logistics.table.active_shipments')}</h3>
            <div className="flex items-center gap-2 p-1 bg-surface-100 rounded-lg">
                {['all', 'delayed', 'in-transit'].map(t_code => (
                    <button 
                        key={t_code}
                        onClick={() => setFilter(t_code)}
                        className={cn(
                            "px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded transition-all",
                            filter === t_code ? "bg-white text-brand-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                        )}
                    >
                        {t(`data.status.${t_code}`)}
                    </button>
                ))}
            </div>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-surface-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white">
                        <th className="px-6 py-4">{t('logistics.table.tracking_id')}</th>
                        <th className="px-6 py-4">{t('logistics.table.route_info')}</th>
                        <th className="px-6 py-4">{t('logistics.table.status')}</th>
                        <th className="px-6 py-4">{t('logistics.table.carrier')}</th>
                        <th className="px-6 py-4">{t('logistics.table.eta')}</th>
                        <th className="px-6 py-4 text-center">{t('logistics.table.threat')}</th>
                        <th className="px-6 py-4">...</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                    {shipments.map(shipment => (
                        <tr key={shipment.id} className="hover:bg-brand-50/50 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-surface-50 flex items-center justify-center group-hover:bg-white transition-colors border border-surface-200">
                                        <Package className="w-4 h-4 text-slate-400 group-hover:text-brand-600" />
                                    </div>
                                    <span className="font-mono text-[13px] font-bold text-slate-700">{shipment.id}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2 text-[13px] font-bold">
                                    <span className="text-slate-600">{t(`data.cities.${shipment.origin}`)}</span>
                                    <ArrowRight className="w-3 h-3 text-brand-600" />
                                    <span className="text-slate-900">{t(`data.cities.${shipment.destination}`)}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className={cn("w-1.5 h-1.5 rounded-full", getStatusColor(shipment.status))}></div>
                                    <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tight">{t(`data.status.${shipment.status}`)}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase">
                                {shipment.carrier}
                            </td>
                            <td className="px-6 py-4 text-[11px] font-mono text-slate-500 font-bold">
                                {new Date(shipment.eta).toLocaleDateString(i18n.language, { month: 'short', day: 'numeric' })}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex justify-center">
                                    <span className={cn(
                                        "status-badge",
                                        shipment.riskScore > 70 ? "status-badge-danger" : 
                                        shipment.riskScore > 40 ? "status-badge-warning" : "status-badge-success"
                                    )}>
                                        {shipment.riskScore}%
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <button className="text-[11px] font-bold text-brand-600 hover:text-brand-700 uppercase tracking-widest">
                                    {t('logistics.table.details')}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        <div className="px-6 py-4 bg-surface-50 border-t border-surface-200 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>{t('logistics.monitoring_status')}</span>
            <div className="flex items-center gap-4">
                <button className="hover:text-brand-600 transition-colors cursor-pointer disabled:opacity-30">{t('common.previous')}</button>
                <div className="w-1 h-1 rounded-full bg-surface-200"></div>
                <button className="hover:text-brand-600 transition-colors cursor-pointer">{t('common.next')}</button>
            </div>
        </div>
      </div>

      {/* Prediction Visualization Dashboard Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
         <div className="dashboard-card p-6">
            <h4 className="card-title">{t('logistics.predictions.congestion')}</h4>
            <div className="space-y-2">
                {[
                    { port: 'singapore', status: 'moderate', delay: '+0.5d' },
                    { port: 'rotterdam', status: 'high', delay: '+2.1d' },
                    { port: 'los_angeles', status: 'extreme', delay: '+4.8d' }
                ].map(p => (
                    <div key={p.port} className="flex items-center justify-between p-3 border border-surface-200 rounded-lg hover:bg-surface-50 transition-colors">
                        <span className="text-[13px] font-bold text-slate-700 uppercase tracking-tight">{t(`data.ports.${p.port}`)}</span>
                        <div className="flex items-center gap-4">
                            <span className={cn(
                                "status-badge",
                                p.status === 'extreme' ? "status-badge-danger" :
                                p.status === 'high' ? "status-badge-warning" : "status-badge-success"
                            )}>{t(`data.status.${p.status}`)}</span>
                            <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-tight">{p.delay}</span>
                        </div>
                    </div>
                ))}
            </div>
         </div>
         
         <div className="dashboard-card p-6 bg-brand-600 text-white overflow-hidden relative group border-none">
            <div className="z-10 relative">
                <h4 className="text-[14px] font-bold uppercase tracking-widest mb-2">{t('logistics.predictions.rerouting')}</h4>
                <p className="text-white/70 text-[11px] font-medium mb-6 max-w-sm leading-relaxed">
                    {t('logistics.predictions.rerouting_desc')}
                </p>
                <div className="flex items-center gap-4">
                    <button className="px-6 py-2.5 bg-white text-brand-600 rounded-md text-[11px] font-bold uppercase tracking-widest hover:bg-white/90 transition-all">
                        {t('logistics.predictions.approve')}
                    </button>
                    <button className="px-6 py-2.5 bg-brand-500 text-white rounded-md text-[11px] font-bold uppercase tracking-widest hover:bg-brand-400 transition-all border border-white/20">
                        {t('logistics.predictions.simulate')}
                    </button>
                </div>
            </div>
            {/* Visual Flair */}
            <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-700"></div>
            <div className="absolute right-4 bottom-4 opacity-10">
                 <Truck className="w-24 h-24 text-white group-hover:scale-110 transition-transform duration-700" />
            </div>
         </div>
      </div>
    </div>
  );
};

export default LogisticsHub;
