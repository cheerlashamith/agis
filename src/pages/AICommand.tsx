import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  BrainCircuit, 
  Zap, 
  Network,
  ChevronRight,
  Terminal,
  Layers
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const AICommand = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="space-y-8">
      {/* Header with Pulse */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-200">
                <BrainCircuit className="text-white w-8 h-8" />
            </div>
            <div>
                <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">{t('ai.title')}</h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <p className="text-slate-500 text-sm font-medium">{t('ai.core_model')}</p>
                </div>
            </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-4">
             <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('ai.latency')}</p>
                <p className="text-lg font-mono font-bold text-slate-700">{(14).toLocaleString(i18n.language)}ms</p>
             </div>
             <div className="h-10 w-px bg-slate-200"></div>
             <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('ai.inference')}</p>
                <p className="text-lg font-mono font-bold text-slate-700">{(1240).toLocaleString(i18n.language)}</p>
             </div>
        </div>
      </div>

      {/* Main Control Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Knowledge Graph Mockup */}
        <div className="lg:col-span-2 dashboard-card p-6 h-[500px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="card-title mb-0 flex items-center gap-2">
                    <Network className="text-brand-600 w-4 h-4" />
                    {t('ai.graph.title')}
                </h3>
                <div className="flex gap-2">
                    <button className="px-3 py-1 bg-surface-100 text-[10px] font-bold text-slate-500 rounded uppercase tracking-wider">{t('ai.graph.expand')}</button>
                    <button className="px-3 py-1 bg-brand-50 text-[10px] font-bold text-brand-600 rounded uppercase tracking-wider">{t('ai.graph.sync')}</button>
                </div>
            </div>
            
            <div className="flex-1 bg-brand-50 rounded-lg border border-brand-100 relative overflow-hidden">
                {/* Simulated Graph Nodes */}
                <div className="absolute inset-0 flex items-center justify-center p-12">
                    <svg className="w-full h-full opacity-[0.15]">
                        <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="#0052CC" strokeWidth="1.5" />
                        <line x1="50%" y1="50%" x2="80%" y2="20%" stroke="#0052CC" strokeWidth="1.5" />
                        <line x1="50%" y1="50%" x2="40%" y2="80%" stroke="#0052CC" strokeWidth="1.5" />
                        <line x1="50%" y1="50%" x2="10%" y2="60%" stroke="#EF4444" strokeWidth="1.5" />
                        <line x1="10%" y1="60%" x2="20%" y2="20%" stroke="#64748B" strokeWidth="1" />
                    </svg>
                    
                    {/* Central Brain Node */}
                    <motion.div 
                        animate={{ scale: [1, 1.05, 1] }} 
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-brand-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20"
                    >
                        <Zap className="text-white w-5 h-5 fill-white" />
                    </motion.div>
                    
                    {/* Peripheral Nodes */}
                    <Node x="20%" y="20%" label={t('ai_command.nodes.route_alpha')} type="cargo" />
                    <Node x="80%" y="20%" label={t('ai_command.nodes.delta_4')} type="hotel" />
                    <Node x="10%" y="60%" label={t('ai_command.nodes.anomaly_sig')} type="alert" />
                    <Node x="40%" y="80%" label={t('ai_command.nodes.sync_cluster')} type="cluster" />
                    <Node x="85%" y="70%" label={t('ai_command.nodes.logistics_l9')} type="cargo" />
                </div>
                
                {/* Legend */}
                <div className="absolute bottom-4 left-4 flex gap-4 bg-white border border-surface-200 p-2.5 rounded shadow-sm">
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-600"></div> {t('ai.graph.legend.active')}
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> {t('ai.graph.legend.critical')}
                    </div>
                </div>
            </div>
        </div>

        {/* Multi-Agent Status */}
        <div className="space-y-6 flex flex-col">
            <div className="dashboard-card p-6 flex-1">
                <h3 className="card-title mb-6 flex items-center gap-2">
                    <Layers className="text-brand-600 w-4 h-4" />
                    {t('ai.processors.title')}
                </h3>
                <div className="space-y-3">
                    {[
                        { name: 'triage_core', task: 'validation', load: 12, status: 'active' },
                        { name: 'predict_v3', task: 'simulation', load: 88, status: 'processing' },
                        { name: 'sentry_a1', task: 'monitoring', load: 5, status: 'standby' },
                        { name: 'auth_bot', task: 'identity', load: 45, status: 'active' }
                    ].map(agent => (
                        <div key={agent.name} className="p-3 bg-surface-50 rounded-md border border-surface-200 flex items-center justify-between group hover:border-brand-200 transition-colors">
                            <div>
                                <p className="text-[12px] font-bold text-slate-900 uppercase tracking-tight">{t(`ai_command.agents.${agent.name}`)}</p>
                                <p className="text-[10px] text-slate-500 font-medium">{t(`ai_command.tasks.${agent.task}`)}</p>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-12 h-1 bg-surface-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-brand-600 transition-all duration-500" style={{ width: `${agent.load}%` }}></div>
                                    </div>
                                    <span className="text-[10px] font-mono font-bold text-slate-400">{agent.load}%</span>
                                </div>
                                <span className={cn(
                                    "text-[9px] font-bold uppercase",
                                    agent.status === 'processing' ? 'text-brand-600 animate-pulse' : 'text-slate-400'
                                )}>{t(`ai_command.status.${agent.status}`)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="dashboard-card p-6 bg-brand-600 text-white border-none shadow-lg shadow-brand-100">
                <h3 className="text-[14px] font-bold uppercase tracking-widest text-white mb-2">{t('ai.matrix.title')}</h3>
                <p className="text-white/60 text-[11px] mb-6 font-medium">{t('ai.matrix.desc')}</p>
                <div className="flex items-center justify-center">
                    <div className="relative w-28 h-28">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="56" cy="56" r="48" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="transparent" />
                            <circle cx="56" cy="56" r="48" stroke="white" strokeWidth="8" fill="transparent" strokeDasharray="301" strokeDashoffset="18" strokeLinecap="round" className="transition-all duration-1000" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold text-white tracking-widest">{(94).toLocaleString(i18n.language)}</span>
                            <span className="text-[9px] font-bold uppercase text-white/50 tracking-tighter">{t('common.percent')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Anomaly Detection Log */}
      <div className="dashboard-card p-6">
        <div className="flex items-center justify-between mb-6">
             <h3 className="card-title mb-0 flex items-center gap-2">
                <Terminal className="text-slate-400 w-4 h-4" />
                {t('ai.stream.title')}
            </h3>
            <button className="text-[10px] font-bold text-slate-500 bg-surface-50 border border-surface-200 px-3 py-1.5 rounded uppercase tracking-widest hover:bg-surface-100 transition-colors">{t('ai.stream.export')}</button>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
            {[
                { time: '10:42:11', type: 'info', key: 'log1', color: 'text-blue-500' },
                { time: '10:43:04', type: 'warn', key: 'log2', color: 'text-amber-500' },
                { time: '10:45:22', type: 'crit', key: 'log3', color: 'text-rose-500' },
                { time: '10:48:15', type: 'info', key: 'log4', color: 'text-emerald-500' },
                { time: '10:50:01', type: 'info', key: 'log5', color: 'text-blue-500' },
            ].map((log, i) => (
                <div key={i} className="flex gap-4 p-2 bg-surface-50 border border-surface-200 rounded-sm group hover:border-brand-600 transition-all cursor-default">
                    <span className="text-slate-400 font-bold">{log.time}</span>
                    <span className={cn("font-bold w-12 text-center", log.color)}>{t(`common.${log.type}`)}</span>
                    <span className="text-slate-700 flex-1 font-medium italic">{t(`ai_command.stream.logs.${log.key}`)}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-600 transition-colors" />
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

const Node = ({ x, y, label, type }: any) => {
    return (
        <motion.div 
            style={{ left: x, top: y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-1.5"
        >
            <div className={cn(
                "w-4 h-4 rounded-full border-2 border-white shadow-lg",
                type === 'cargo' ? 'bg-brand-500' : 
                type === 'hotel' ? 'bg-indigo-500' :
                type === 'alert' ? 'bg-rose-500 animate-ping' : 'bg-amber-500'
            )}></div>
            <div className="px-2 py-1 bg-white/90 backdrop-blur rounded border border-slate-200 shadow-sm">
                <span className="text-[8px] font-bold uppercase tracking-widest text-slate-600 whitespace-nowrap">{label}</span>
            </div>
        </motion.div>
    );
};

export default AICommand;
