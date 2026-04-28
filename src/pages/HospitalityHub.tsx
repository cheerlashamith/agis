import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  ShieldAlert, 
  Map as MapIcon, 
  Phone, 
  MessageSquare, 
  Users, 
  Search,
  Radio,
  Navigation,
  ChevronRight,
  AlertCircle,
  BellRing,
  CheckCircle,
  X,
  Send,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_INCIDENTS } from '../services/mockData';
import { Incident, Severity } from '../types';
import { cn } from '../lib/utils';
import { aiService } from '../services/gemini.ts';

const FLOOR_PLAN_NODES = [
  { id: "ballroom", key: "ballroom", x: 50, y: 45 },
  { id: "poolside", key: "poolside", x: 80, y: 30 },
  { id: "lobby", key: "lobby", x: 20, y: 65 },
  { id: "north-wing", key: "north_wing", x: 35, y: 25 },
  { id: "south-wing", key: "south_wing", x: 65, y: 75 },
];

const INITIAL_RESPONDERS = [
  { id: 'R1', key: 'security', x: 10, y: 10, targetNodeId: null },
  { id: 'R2', key: 'medical', x: 90, y: 90, targetNodeId: null },
  { id: 'R3', key: 'fire', x: 50, y: 90, targetNodeId: null },
];

const HospitalityHub = () => {
  const { t, i18n } = useTranslation();
  const [incidents, setIncidents] = useState<Incident[]>(MOCK_INCIDENTS);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(MOCK_INCIDENTS[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [responders, setResponders] = useState(INITIAL_RESPONDERS);
  const [selectedResponderId, setSelectedResponderId] = useState<string | null>(null);
  const [isResolutionModalOpen, setIsResolutionModalOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [messages, setMessages] = useState<Record<string, { id: string, sender: string, text: string, time: string }[]>>({});
  const [chatValue, setChatValue] = useState('');

  const translateIncidentType = (type: string) => {
    return t(`data.incident_types.${type}`);
  };

  const translateLocation = (loc: string) => {
    return t(`data.locations.${loc}`);
  };

  const translateMessage = (msg: string) => {
    return t(`data.messages.${msg}`);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIncident || !chatValue.trim()) return;

    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      sender: t('common.sender_ops'),
      text: chatValue,
      time: new Date().toLocaleTimeString(i18n.language, { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => ({
      ...prev,
      [selectedIncident.id]: [...(prev[selectedIncident.id] || []), newMessage]
    }));
    setChatValue('');
  };

  // Sync responders to follow the selected incident
  useEffect(() => {
    if (selectedIncident) {
      handleAnalyze(selectedIncident);
      
      // Update responder targets
      const targetNode = FLOOR_PLAN_NODES.find(n => 
        selectedIncident.location.toLowerCase().includes(n.id.toLowerCase()) || 
        (selectedIncident.location.toLowerCase().includes("ballroom") && n.id === "ballroom")
      );

      if (targetNode) {
        setResponders(prev => prev.map(r => ({
          ...r,
          targetNodeId: targetNode.id
        })));
      }
    }
  }, [selectedIncident]);

  // Simulation loop for responder movement
  useEffect(() => {
    const interval = setInterval(() => {
      setResponders(current => current.map(r => {
        if (!r.targetNodeId) return r;
        const target = FLOOR_PLAN_NODES.find(n => n.id === r.targetNodeId);
        if (!target) return r;

        // Move 2% closer to target in each tick
        const dx = target.x - r.x;
        const dy = target.y - r.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 2) return r; // Arrived

        return {
          ...r,
          x: r.x + (dx / distance) * 2,
          y: r.y + (dy / distance) * 2,
        };
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAnalyze = async (incident: Incident) => {
    setIsAnalyzing(true);
    const result = await aiService.analyzeCrisisTriage(incident, i18n.language);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  const confirmResolve = () => {
    if (!selectedIncident) return;
    
    setIncidents(prev => prev.map(inc => 
      inc.id === selectedIncident.id 
        ? { ...inc, status: 'resolved' as const, description: `${inc.description}\n\n${t('common.resolve').toUpperCase()}: ${resolutionNotes}` } 
        : inc
    ));
    
    setIsResolutionModalOpen(false);
    setResolutionNotes('');
    // Optionally deselect or keep selected
  };

  const getSeverityColor = (sev: Severity) => {
    switch (sev) {
      case "critical": return "text-rose-600 bg-rose-50 border-rose-200";
      case "high": return "text-orange-600 bg-orange-50 border-orange-200";
      case "medium": return "text-amber-600 bg-amber-50 border-amber-200";
      default: return "text-emerald-600 bg-emerald-50 border-emerald-200";
    }
  };

  const selectedResponder = responders.find(r => r.id === selectedResponderId);
  const targetNode = selectedResponder?.targetNodeId 
    ? FLOOR_PLAN_NODES.find(n => n.id === selectedResponder.targetNodeId)
    : null;
  const targetNodeName = targetNode ? t(`hospitality.nodes.${targetNode.key}`) : t('data.status.idle');

  const svgRef = useRef<SVGSVGElement>(null);

  const handleResponderDragEnd = (responderId: string, info: any) => {
    if (!svgRef.current) return;
    
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((info.point.x - rect.left) / rect.width) * 100;
    const y = ((info.point.y - rect.top) / rect.height) * 100;

    // Find nearest node within threshold (8 units)
    let nearestNodeId: string | null = null;
    let minDistance = 8;

    FLOOR_PLAN_NODES.forEach(node => {
      const dist = Math.sqrt(Math.pow(node.x - x, 2) + Math.pow(node.y - y, 2));
      if (dist < minDistance) {
        minDistance = dist;
        nearestNodeId = node.id;
      }
    });

    if (nearestNodeId) {
      setResponders(prev => prev.map(r => 
        r.id === responderId ? { ...r, targetNodeId: nearestNodeId } : r
      ));
      setSelectedResponderId(responderId);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 h-[calc(100vh-160px)]" onClick={() => setSelectedResponderId(null)}>
      {/* Sidebar: Incident Feed */}
      <div className="xl:col-span-3 flex flex-col gap-4">
        <div className="flex items-center justify-between mb-2">
            <h3 className="card-title mb-0">{t('hospitality.live_incidents')}</h3>
            <span className="status-badge status-badge-danger animate-pulse">
                {incidents.length} {t('common.active')}
            </span>
        </div>
        
        <div className="relative mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
                type="text" 
                placeholder={t('common.search_zones')} 
                className="w-full pl-9 pr-4 py-2 bg-white border border-surface-200 rounded-md text-[13px] focus:outline-none focus:ring-1 focus:ring-brand-500 shadow-sm"
            />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
            {incidents.filter(inc => inc.status !== 'resolved').map((incident) => (
                <motion.div
                    key={incident.id}
                    layoutId={incident.id}
                    onClick={() => setSelectedIncident(incident)}
                    className={cn(
                        "p-4 rounded-lg border cursor-pointer transition-all",
                        selectedIncident?.id === incident.id 
                            ? "bg-white border-brand-500 shadow-md ring-1 ring-brand-500" 
                            : "bg-white border-surface-200 hover:bg-surface-50"
                    )}
                >
                    <div className="flex justify-between items-start mb-2">
                        <span className={cn(
                            "status-badge",
                            incident.severity === 'critical' ? 'status-badge-danger' : 
                            incident.severity === 'high' ? 'status-badge-danger opacity-80' : 
                            incident.severity === 'medium' ? 'status-badge-warning' : 'status-badge-success'
                        )}>
                            {t(`data.severity.${incident.severity}`)}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono font-bold">
                            {incident.id}
                        </span>
                    </div>
                    <h4 className="font-bold text-[13px] leading-tight text-slate-900">{translateIncidentType(incident.type)}</h4>
                    <div className="flex items-center gap-1 mt-2 text-[11px] font-medium text-slate-500">
                        <MapIcon className="w-3 h-3 text-slate-400" />
                        {translateLocation(incident.location)}
                    </div>
                </motion.div>
            ))}
        </div>
        
        <button className="w-full py-2.5 bg-red-600 text-white rounded-md font-bold text-[11px] uppercase tracking-wider shadow-sm hover:bg-red-700 active:scale-95 transition-all flex items-center justify-center gap-2">
            <BellRing className="w-3.5 h-3.5" />
            {t('hospitality.emergency_dial')}
        </button>
      </div>

      {/* Main Content: Map & Details */}
      <div className="xl:col-span-9 grid grid-rows-2 gap-6 h-full">
        {/* Top Half: Interactive Node Map */}
        <div className="dashboard-card relative group bg-brand-50">
            <div className="absolute top-4 left-4 z-20 flex gap-2">
                 <div className="px-3 py-1.5 bg-white border border-surface-200 text-[11px] font-bold rounded-md shadow-sm flex items-center gap-2 uppercase tracking-tight">
                    <Navigation className="w-3.5 h-3.5 text-brand-600" />
                    {t('hospitality.tactical_overlay')}
                 </div>
                 <div className="px-3 py-1.5 bg-white border border-surface-200 text-[11px] font-bold rounded-md shadow-sm flex items-center gap-2 uppercase tracking-tight">
                    <Users className="w-3.5 h-3.5 text-emerald-600" />
                    {responders.length} {t('hospitality.units_online')}
                 </div>
            </div>
            
            <div className="absolute inset-0 overflow-hidden">
                {/* Visual Grid Backdrop */}
                <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0052CC_1.5px,transparent_1.5px)] [background-size:32px_32px]"></div>
                
                <svg ref={svgRef} className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Connection Lines (Aesthetics) */}
                    {FLOOR_PLAN_NODES.map((node, i) => (
                      FLOOR_PLAN_NODES.slice(i + 1).map((next, j) => (
                        <line 
                          key={`${i}-${j}`}
                          x1={node.x} y1={node.y} x2={next.x} y2={next.y}
                          stroke="#0052CC" strokeWidth="0.1" strokeDasharray="1 1"
                        />
                      ))
                    ))}
                    
                    {/* Node Labels and Circles */}
                    {FLOOR_PLAN_NODES.map(node => {
                        const activeInc = incidents.find(inc => 
                            inc.location === node.id || inc.location.includes(node.id)
                        );
                        
                        return (
                          <g 
                            key={node.id} 
                            style={{ cursor: 'pointer' }}
                            className="group/node"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (activeInc) setSelectedIncident(activeInc);
                            }}
                          >
                            <circle 
                                cx={node.x} cy={node.y} r="1.8" 
                                fill={activeInc ? "#EF4444" : "#CBD5E1"} 
                                className={cn(
                                    "transition-all duration-300",
                                    activeInc ? "animate-pulse" : "group-hover/node:fill-brand-600"
                                )}
                            />
                            {activeInc && (
                                <circle 
                                    cx={node.x} cy={node.y} r="3" 
                                    fill="transparent" stroke="#EF4444" strokeWidth="0.2" 
                                    className="animate-ping"
                                />
                            )}
                            <text 
                                x={node.x} y={node.y + 4} 
                                className={cn(
                                    "text-[2px] font-bold uppercase tracking-tighter transition-all duration-200",
                                    activeInc ? "fill-red-600" : "fill-slate-400 group-hover/node:fill-brand-700"
                                )}
                                textAnchor="middle"
                            >
                                {t(`hospitality.nodes.${node.key}`)}
                            </text>
                            {activeInc && (
                                <g transform={`translate(${node.x}, ${node.y - 4.5})`}>
                                    <rect x="-6" y="-1.5" width="12" height="3" rx="0.5" fill="#EF4444" />
                                    <text y="0.5" className="text-[1.5px] font-black fill-white text-center" textAnchor="middle">{t('hospitality.alert')}: {activeInc.id}</text>
                                </g>
                            )}
                          </g>
                        );
                    })}

                    {/* Responders */}
                    {responders.map(r => (
                        <motion.g 
                            key={r.id}
                            style={{ cursor: 'grab' }}
                            whileDrag={{ cursor: 'grabbing', scale: 1.2 }}
                            drag
                            dragMomentum={false}
                            onDragEnd={(_, info) => handleResponderDragEnd(r.id, info)}
                            animate={{ x: r.x, y: r.y }}
                            transition={{ duration: 1, ease: "linear" }}
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedResponderId(r.id);
                            }}
                            className="group/responder"
                        >
                            <circle r="1.2" fill="#0052CC" stroke="white" strokeWidth="0.3" className="group-hover/responder:fill-brand-700 transition-colors" />
                            <text y="-2" className="text-[1.5px] font-bold fill-brand-700 pointer-events-none" textAnchor="middle">{t(`hospitality.responders.${r.key}`)}-{r.id}</text>
                            
                            {selectedResponderId === r.id && (
                                <g transform="translate(0, -8)">
                                    <rect x="-8" y="-5" width="16" height="10" rx="1" fill="white" stroke="#E2E8F0" strokeWidth="0.2 shadow-lg" />
                                    <text x="-7" y="-2" className="fill-slate-900 text-[1.4px] font-bold uppercase">{t('hospitality.unit_status')}</text>
                                    <text x="-7" y="1" className="fill-brand-600 text-[1.2px] font-bold uppercase">{t('hospitality.transit_to')}: {targetNodeName}</text>
                                    <text x="-7" y="3.5" className="fill-slate-500 text-[1.2px] font-bold uppercase tracking-widest">{t('hospitality.deployment_active')}</text>
                                </g>
                            )}
                        </motion.g>
                    ))}
                </svg>
            </div>
            
            {/* Map Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-10">
                 <button className="p-2 bg-white rounded-md border border-surface-200 shadow-sm hover:bg-surface-50 text-slate-600 transition-colors">
                    <Radio className="w-4 h-4" />
                 </button>
                 <button className="p-2 bg-white rounded-md border border-surface-200 shadow-sm hover:bg-surface-50 text-slate-600 transition-colors">
                    <MapIcon className="w-4 h-4" />
                 </button>
            </div>
        </div>

        {/* Bottom Half: Incident Control Panel */}
        <div className="hidden lg:grid grid-cols-2 gap-6">
            {/* Command Center */}
            <div className="dashboard-card p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="card-title mb-0">{t('hospitality.response_management')}</h3>
                    <button className="text-[11px] font-bold text-brand-600 hover:underline uppercase">{t('common.view_logs')}</button>
                </div>
                
                <div className="flex-1 flex flex-col min-h-0">
                    {selectedIncident && (
                        <div className="flex flex-col h-full gap-4">
                            {/* Situational Overview Header */}
                            <div className="p-3 bg-surface-50 rounded border border-surface-200">
                                <p className="text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-widest">{t('hospitality.situational_overview')}</p>
                                <p className="text-[12px] text-slate-700 font-medium leading-tight line-clamp-2">
                                    {translateMessage(selectedIncident.description)}
                                </p>
                            </div>
                            
                            {/* Chat Feed */}
                            <div className="flex-1 bg-slate-50 border border-slate-100 rounded-lg p-3 overflow-y-auto space-y-3 custom-scrollbar flex flex-col">
                                <div className="text-center mb-2">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] bg-white px-2 py-0.5 rounded border border-slate-100 italic">{t('hospitality.tactical_line')}</span>
                                </div>
                                
                                <div className="space-y-3 flex-1">
                                    {messages[selectedIncident.id]?.map((msg) => (
                                        <motion.div 
                                            key={msg.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex flex-col gap-1"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-bold text-brand-600 uppercase tracking-tighter">{msg.sender}</span>
                                                <span className="text-[9px] font-medium text-slate-400">{msg.time}</span>
                                            </div>
                                            <div className="px-3 py-2 bg-white border border-surface-200 rounded-md shadow-sm max-w-[85%]">
                                                <p className="text-[12px] text-slate-700 font-medium">{msg.text}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                    {(!messages[selectedIncident.id] || messages[selectedIncident.id].length === 0) && (
                                        <div className="flex-1 flex items-center justify-center flex-col opacity-30 grayscale saturate-0 space-y-2 mt-8">
                                            <MessageSquare className="w-8 h-8 text-slate-400" />
                                            <p className="text-[10px] font-bold uppercase tracking-widest">{t('hospitality.no_comms')}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Chat Input */}
                            <form onSubmit={handleSendMessage} className="relative">
                                <input 
                                    type="text"
                                    value={chatValue}
                                    onChange={(e) => setChatValue(e.target.value)}
                                    placeholder={t('hospitality.issue_command')}
                                    className="w-full pl-4 pr-12 py-2.5 bg-white border border-surface-200 rounded-lg text-[13px] font-medium focus:outline-none focus:ring-1 focus:ring-brand-500 shadow-sm"
                                />
                                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-brand-600 hover:bg-brand-50 rounded transition-colors">
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                            
                            <div className="grid grid-cols-2 gap-3">
                                <button className="p-2.5 bg-brand-50 border border-brand-100 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-100 transition-colors group">
                                    <Phone className="w-4 h-4 text-brand-600 group-hover:scale-110 transition-transform" />
                                    <span className="text-[10px] font-bold uppercase text-brand-700 tracking-wider">{t('hospitality.emergency_dial')}</span>
                                </button>
                                <button 
                                    onClick={() => setIsResolutionModalOpen(true)}
                                    className="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-50 transition-colors group"
                                >
                                    <CheckCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                                    <span className="text-[10px] font-bold uppercase text-slate-700 tracking-wider">{t('common.resolve')}</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* AI Advisor Panel */}
            <div className="dashboard-card p-6 bg-brand-600 text-white flex flex-col border-none shadow-lg shadow-brand-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                            <Radio className="text-white w-4 h-4 animate-pulse" />
                        </div>
                        <h3 className="text-[14px] font-bold uppercase tracking-wider">{t('hospitality.ai_advisor')}</h3>
                    </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                    {isAnalyzing ? (
                        <div className="flex items-center justify-center h-full space-y-2 flex-col">
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">ANALYTIC NODE SYNC...</p>
                        </div>
                    ) : aiAnalysis ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                            <div className="bg-white/10 rounded-lg p-3 border border-white/10">
                                <p className="text-[10px] font-bold uppercase text-white/70 mb-2 tracking-widest">{t('hospitality.triage_instructions')}</p>
                                <div className="space-y-2">
                                    {aiAnalysis.recommendedActions.map((action: string, i: number) => (
                                        <div key={i} className="flex items-start gap-2 text-[13px] font-medium transition-colors hover:text-white/80">
                                            <ChevronRight className="w-4 h-4 mt-0.5 text-white/60" />
                                            <span>{action}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between bg-white p-4 rounded-lg">
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-white/70 tracking-widest">{t('hospitality.threat_index')}</p>
                                    <p className="text-xl font-bold text-white">{aiAnalysis.urgencyScore}%</p>
                                </div>
                                <button className="bg-white text-brand-600 px-4 py-2 rounded-md font-bold text-[11px] uppercase tracking-widest hover:bg-white/90 transition-colors">
                                    {t('hospitality.deploy')}
                                </button>
                            </div>
                        </motion.div>
                    ) : null}
                </div>
            </div>
        </div>
      </div>

      {/* Resolution Modal */}
      <AnimatePresence>
        {isResolutionModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-surface-200"
                >
                    <div className="px-6 py-4 border-b border-surface-100 flex items-center justify-between bg-surface-50">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-emerald-600" />
                            <h3 className="font-bold text-slate-900 uppercase tracking-widest text-sm">{t('hospitality.resolution_notes')}</h3>
                        </div>
                        <button 
                            onClick={() => setIsResolutionModalOpen(false)}
                            className="p-1 hover:bg-surface-200 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 text-slate-400" />
                        </button>
                    </div>
                    
                    <div className="p-6">
                        <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                            {t('hospitality.resolving')}: <span className="text-slate-900">{translateIncidentType(selectedIncident?.type || '')} ({selectedIncident?.id})</span>
                        </p>
                        
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                            {t('hospitality.action_summary')}
                        </label>
                        <textarea 
                            value={resolutionNotes}
                            onChange={(e) => setResolutionNotes(e.target.value)}
                            placeholder={t('hospitality.resolution_placeholder')}
                            className="w-full h-32 p-4 bg-surface-50 border border-surface-200 rounded-lg text-[13px] font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
                        />
                        
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <button 
                                onClick={() => setIsResolutionModalOpen(false)}
                                className="py-3 px-4 bg-white border border-surface-200 text-slate-600 rounded-lg font-bold text-[11px] uppercase tracking-widest hover:bg-surface-50 transition-all"
                            >
                                {t('common.cancel')}
                            </button>
                            <button 
                                onClick={confirmResolve}
                                disabled={resolutionNotes.length < 5}
                                className="py-3 px-4 bg-emerald-600 text-white rounded-lg font-bold text-[11px] uppercase tracking-widest hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100"
                            >
                                {t('common.confirm')}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HospitalityHub;
