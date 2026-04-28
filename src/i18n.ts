import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": {
        "dashboard": "System Dashboard",
        "logistics": "Logistics Hub",
        "hospitality": "Hospitality Hub",
        "analytics": "Central Analytics",
        "command": "AI Command"
      },
      "topbar": {
        "network_status": "Network Status: SECURE",
        "active_nodes": "Active Nodes",
        "ai_confidence": "AI Confidence",
        "system_status": "SYSTEM STATUS",
        "operational": "Operational",
        "title": "Crisis & Supply Optimization"
      },
      "common": {
        "search": "Search Global Data...",
        "details": "Details",
        "actions": "Actions",
        "status": "Status",
        "resolve": "Resolve",
        "confirm": "Confirm",
        "cancel": "Cancel",
        "all": "All",
        "active": "Active",
        "resolved": "Resolved",
        "search_zones": "Search zones...",
        "manual_trigger": "Manual Emergency Trigger",
        "view_logs": "View Logs",
        "previous": "Previous",
        "next": "Next",
        "days": "days",
        "days_short": {
          "mon": "Mon",
          "tue": "Tue",
          "wed": "Wed",
          "thu": "Thu",
          "fri": "Fri",
          "sat": "Sat",
          "sun": "Sun"
        },
        "minutes_ago": "{{count}} minutes ago",
        "seconds_ago": "{{count}} seconds ago",
        "stable": "Stable",
        "percent": "Percent",
        "info": "INFO",
        "warn": "WARN",
        "crit": "CRIT",
        "sender_ops": "COMMAND-OPS",
        "low": "Low",
        "medium": "Medium",
        "high": "High",
        "critical": "Critical"
      },
      "hospitality": {
        "live_incidents": "Live Incidents",
        "tactical_overlay": "Interactive Tactical Overlay",
        "units_online": "Units Online",
        "situational_overview": "Situational Overview",
        "emergency_dial": "Emergency Dial",
        "issue_command": "Issue command...",
        "broadcast": "Broadcast Unit",
        "mark_resolved": "Mark as Resolved",
        "response_management": "Response Management",
        "ai_advisor": "AI Neural Advisor",
        "triage_instructions": "TRIAGE INSTRUCTIONS",
        "threat_index": "THREAT INDEX",
        "deploy": "DEPLOY",
        "resolution_notes": "Incident Resolution Notes",
        "resolving": "Resolving",
        "action_summary": "Action Summary & Notes",
        "resolution_placeholder": "Detail the steps taken to restore safety...",
        "alert": "ALERT",
        "unit_status": "UNIT STATUS",
        "transit_to": "TRANSIT TO",
        "deployment_active": "DEPLOYMENT ACTIVE",
        "tactical_line": "Secure Tactical Line",
        "no_comms": "No Active Comms",
        "nodes": {
          "ballroom": "Grand Ballroom",
          "poolside": "Poolside",
          "lobby": "Main Lobby",
          "north_wing": "North Wing",
          "south_wing": "South Wing"
        },
        "responders": {
          "security": "Security",
          "medical": "Medical",
          "fire": "Fire"
        }
      },
      "dashboard": {
        "overview": "System Overview",
        "real_time_status": "Real-time status of hospitality nodes and global supply chains.",
        "last_sync": "Last Sync: {{time}} ago",
        "metrics": {
          "hospitality_safety": "Hospitality Safety",
          "logistics_efficiency": "Logistics Efficiency",
          "active_incidents": "Active Incidents",
          "ai_confidence": "AI Confidence",
          "vs_last_24h": "vs last 24h"
        },
        "charts": {
          "coordination": "Cross-Network Coordination",
          "logistics_flow": "Logistics Flow",
          "crisis_intensity": "Crisis Intensity",
          "risk_distribution": "Regional Risk Distribution",
          "view_risk_map": "VIEW RISK MAP"
        },
        "ai_triage": {
          "title": "Live AI Triage Activity",
          "logs": {
            "log1": {
              "action": "Auto-Rerouting SHP-9020",
              "details": "Bypassed Port of Shanghai due to congestion"
            },
            "log2": {
              "action": "Crisis Notification: H-Bali",
              "details": "Evacuation protocol initiated for Zone B"
            },
            "log3": {
              "action": "Anomaly Detection: Node 04",
              "details": "Sensor variance in cold-chain storage"
            }
          }
        },
        "global_status": {
          "title": "Global Status",
          "interactive_node": "Interactive Node Overlay"
        }
      },
      "logistics": {
        "title": "Global Logistics Hub",
        "active_vessels": "Autonomous monitoring and risk mitigation for {{count}} active vessels.",
        "search_placeholder": "Search Tracking ID...",
        "monitoring_status": "Core Monitoring Engaged",
        "alerts": {
          "critical": "Critical Alerts",
          "new_count": "{{count}} NEW",
          "review_reroute": "REVIEW REROUTE OPTION"
        },
        "stats": {
          "transit_accuracy": "Transit Accuracy",
          "trend": "+1.2% Trend",
          "avg_lead_time": "Avg Lead Time",
          "risk_exposure": "Risk Exposure",
          "initiate_prediction": "Initiate Prediction"
        },
        "table": {
          "active_shipments": "Active Shipments",
          "tracking_id": "Tracking ID",
          "route_info": "Route Info",
          "status": "Current Status",
          "carrier": "Carrier",
          "eta": "ETA",
          "threat": "Threat",
          "details": "DETAILS"
        },
        "predictions": {
          "congestion": "Port Congestion Prediction",
          "rerouting": "Autonomous Rerouting Engine",
          "rerouting_desc": "AI agent identifies SHP-9902 path disruption. Recommended reroute through Subic Bay increases delivery confidence by 42%.",
          "approve": "Approve",
          "simulate": "Simulate"
        }
      },
      "ai": {
        "title": "AI Neural Command",
        "core_model": "Core Model: Gemini 3.1 Pro Integrated",
        "latency": "Model Latency",
        "inference": "Inference/Sec",
        "graph": {
          "title": "Neural Strategy Graph",
          "expand": "Expand",
          "sync": "Sync",
          "legend": {
            "active": "Active",
            "critical": "Critical"
          }
        },
        "processors": {
          "title": "Sub-Agent Processors"
        },
        "matrix": {
          "title": "Confidence Matrix",
          "desc": "Real-time inference accuracy rating across all nodes."
        },
        "stream": {
          "title": "Raw Intelligence Stream",
          "export": "Export .LOG"
        }
      },
      "analytics": {
        "title": "Timeline & Performance",
        "desc": "Detailed historical analysis of system events and coordination accuracy.",
        "export": "Export Report",
        "filter": "Filter",
        "efficiency": "Coordination Efficiency Flow",
        "insight": {
          "title": "Efficiency Insight",
          "desc": "Wednesday saw a dip in performance due to synchronized anomalies in North America and APAC nodes. AI self-healing mitigated 84% of potential downtime."
        },
        "weighting": "Severity Weighting",
        "log": "Intelligence Log Timeline",
        "live_monitoring": "LIVE MONITORING ACTIVE",
        "thresholds": {
          "critical": "Critical Threshold",
          "high": "High Priority",
          "standard": "Standard Sync"
        },
        "strategy": {
          "title": "Quarterly Strategy",
          "report": "Delta Report Q1.26"
        },
        "logs": {
          "log1": {
            "type": "Logistics Opt",
            "title": "Route Shift: SHP-4451",
            "msg": "AI detected storm cell in North Sea. Vesssel rerouted. ETA impact: +4h."
          },
          "log2": {
            "type": "Response Protocol",
            "title": "Sensor Clear: NYC-HUB",
            "msg": "Ballroom sensor cleared. Maintenance confirmed false positive (theatrical fog)."
          },
          "log3": {
            "type": "Core Sync",
            "title": "Global Node Propagation",
            "msg": "Coordinating state updates across 2,400 sensors in EMEA region."
          },
          "log4": {
            "type": "Health Alert",
            "title": "Anomaly: Dubai Resort",
            "msg": "Multiple reported gastro-intestinal distress. AI suggests medical triage."
          }
        }
      },
      "data": {
        "regions": {
          "asia_pacific": "Asia Pacific",
          "north_america": "North America",
          "europe": "Europe",
          "middle_east": "Middle East"
        },
        "status": {
          "in-transit": "In Transit",
          "delayed": "Delayed",
          "delivered": "Delivered",
          "active": "Active",
          "resolved": "Resolved",
          "success": "Success",
          "idle": "IDLE",
          "extreme": "Extreme",
          "moderate": "Moderate",
          "high": "High",
          "processing": "Processing",
          "standby": "Standby"
        },
        "ports": {
          "singapore": "Port of Singapore",
          "rotterdam": "Rotterdam Gateway",
          "los_angeles": "Los Angeles Terminal"
        },
        "incident_types": {
          "fire_alarm": "Fire Alarm Triggered",
          "medical": "Medical Emergency",
          "security": "Security Breach detected",
          "system": "Network Anomaly",
          "weather": "Weather Disruption"
        },
        "severity": {
          "low": "Low",
          "medium": "Medium",
          "high": "High",
          "critical": "Critical"
        },
        "cities": {
          "singapore": "Port of Singapore",
          "shanghai": "Shanghai, CN",
          "dubai": "Dubai, UAE",
          "rotterdam": "Rotterdam, NL",
          "los_angeles": "Los Angeles, US",
          "london": "London, UK"
        },
        "locations": {
            "north_wing_floor_4": "North Wing, Floor 4",
            "poolside": "Poolside Area"
        },
        "messages": {
            "smoke_detected": "Smoke detected in electrical closet. Automatic fire doors engaged.",
            "heatstroke": "Guest showing signs of heatstroke. EMS contacted.",
            "typhoon": "Typhoon formation in South China Sea; Rerouting required."
        }
      },
      "ai_command": {
        "nodes": {
          "route_alpha": "Route Alpha",
          "delta_4": "Node Delta-4",
          "anomaly_sig": "Anomaly Sig",
          "sync_cluster": "Sync Cluster",
          "logistics_l9": "Logistics L-9"
        },
        "agents": {
          "triage_core": "Triage-Core",
          "predict_v3": "Predict-V3",
          "sentry_a1": "Sentry-A1",
          "auth_bot": "Auth-Bot"
        },
        "tasks": {
          "validation": "Alert Validation",
          "simulation": "Logistics Simulation",
          "monitoring": "Health Monitor",
          "identity": "Identity Verification"
        },
        "status": {
          "active": "Active",
          "processing": "Processing",
          "standby": "Standby"
        },
        "stream": {
          "logs": {
            "log1": "Core.Aegis: Initializing node sync Asia-East-1",
            "log2": "Prophet.V3: Shipment vector variance SHP-9021",
            "log3": "Sentry.Ops: Incident payload Floor 4. Triage ACTIVE.",
            "log4": "Neural.Core: Model weights updated v4.2.1-Alpha",
            "log5": "Logistics.Opt: Route recalculated for EMEA Cluster."
          }
        }
      }
    }
  },
  es: {
    translation: {
      "nav": {
        "dashboard": "Panel de Control",
        "logistics": "Centro Logístico",
        "hospitality": "Centro de Hospitalidad",
        "analytics": "Analítica Central",
        "command": "Comando IA"
      },
      "topbar": {
        "network_status": "Estado de Red: SEGURO",
        "active_nodes": "Nodos Activos",
        "ai_confidence": "Confianza IA",
        "system_status": "ESTADO DEL SISTEMA",
        "operational": "Operativo",
        "title": "Optimización de Crisis y Suministro"
      },
      "common": {
        "search": "Buscar Datos Globales...",
        "details": "Detalles",
        "actions": "Acciones",
        "status": "Estado",
        "resolve": "Resolver",
        "confirm": "Confirmar",
        "cancel": "Cancelar",
        "all": "Todos",
        "active": "Activo",
        "resolved": "Resuelto",
        "search_zones": "Buscar zonas...",
        "manual_trigger": "Activador de Emergencia Manual",
        "view_logs": "Ver Registros",
        "previous": "Anterior",
        "next": "Siguiente",
        "days": "días",
        "days_short": {
          "mon": "Lun",
          "tue": "Mar",
          "wed": "Mié",
          "thu": "Jue",
          "fri": "Vie",
          "sat": "Sáb",
          "sun": "Dom"
        },
        "minutes_ago": "hace {{count}} minutos",
        "seconds_ago": "hace {{count}} segundos",
        "stable": "Estable",
        "percent": "Porcentaje",
        "info": "INFO",
        "warn": "AVISO",
        "crit": "CRIT",
        "sender_ops": "OPS-MANDO",
        "low": "Bajo",
        "medium": "Medio",
        "high": "Alto",
        "critical": "Crítico"
      },
      "hospitality": {
        "live_incidents": "Incidentes en Vivo",
        "tactical_overlay": "Capa Táctica Interactiva",
        "units_online": "Unidades en Línea",
        "situational_overview": "Resumen Situacional",
        "emergency_dial": "Marcar Emergencia",
        "issue_command": "Emitir comando...",
        "broadcast": "Transmitir Unidad",
        "mark_resolved": "Mark as Resolved",
        "response_management": "Gestión de Respuesta",
        "ai_advisor": "Asesor Neuronal IA",
        "triage_instructions": "INSTRUCCIONES DE CLASIFICACIÓN",
        "threat_index": "ÍNDICE DE AMENAZA",
        "deploy": "DESPLEGAR",
        "resolution_notes": "Notas de Resolución de Incidentes",
        "resolving": "Resolviendo",
        "action_summary": "Resumen de Acciones y Notas",
        "resolution_placeholder": "Detalle los pasos tomados para restaurar la seguridad...",
        "alert": "ALERTA",
        "unit_status": "ESTADO DE LA UNIDAD",
        "transit_to": "TRANSITANDO A",
        "deployment_active": "DESPLIEGUE ACTIVO",
        "tactical_line": "Línea Táctica Segura",
        "no_comms": "Sin Comunicaciones Activas",
        "nodes": {
          "ballroom": "Gran Salón",
          "poolside": "Lado de la Piscina",
          "lobby": "Vestíbulo Principal",
          "north_wing": "Ala Norte",
          "south_wing": "Ala Sur"
        },
        "responders": {
          "security": "Seguridad",
          "medical": "Médico",
          "fire": "Incendios"
        }
      },
      "dashboard": {
        "overview": "Visión General del Sistema",
        "real_time_status": "Estado en tiempo real de nodos de hospitalidad y cadenas de suministro globales.",
        "last_sync": "Última sincronización: hace {{time}}",
        "metrics": {
          "hospitality_safety": "Seguridad de Hospitalidad",
          "logistics_efficiency": "Eficiencia Logística",
          "active_incidents": "Incidentes Activos",
          "ai_confidence": "Confianza de IA",
          "vs_last_24h": "vs últimas 24h"
        },
        "charts": {
          "coordination": "Coordinación entre Redes",
          "logistics_flow": "Flujo Logístico",
          "crisis_intensity": "Intensidad de Crisis",
          "risk_distribution": "Distribución de Riesgo Regional",
          "view_risk_map": "VER MAPA DE RIESGO"
        },
        "ai_triage": {
          "title": "Actividad de Clasificación IA en Vivo",
          "logs": {
            "log1": {
              "action": "Auto-Reruta SHP-9020",
              "details": "Puerto de Shanghái evitado por congestión"
            },
            "log2": {
              "action": "Notificación de Crisis: H-Bালি",
              "details": "Protocolo de evacuación iniciado para Zona B"
            },
            "log3": {
              "action": "Detección de Anomalía: Nodo 04",
              "details": "Varianza del sensor en almacenamiento de cadena de frío"
            }
          }
        },
        "global_status": {
          "title": "Estado Global",
          "interactive_node": "Superposición de Nodos Interactiva"
        }
      },
      "logistics": {
        "title": "Centro Logístico Global",
        "active_vessels": "Monitoreo autónomo y mitigación de riesgos para {{count}} embarcaciones activas.",
        "search_placeholder": "Buscar ID de Seguimiento...",
        "alerts": {
          "critical": "Alertas Críticas",
          "new_count": "{{count}} NUEVAS",
          "review_reroute": "REVISAR OPCIÓN DE REDIRECCIÓN"
        },
        "stats": {
          "transit_accuracy": "Precisión de Tránsito",
          "trend": "+1.2% Tendencia",
          "avg_lead_time": "Tiempo de Entrega Promedio",
          "risk_exposure": "Exposición al Riesgo",
          "initiate_prediction": "Iniciar Predicción"
        },
        "table": {
          "active_shipments": "Envíos Activos",
          "tracking_id": "ID de Seguimiento",
          "route_info": "Información de Ruta",
          "status": "Estado Actual",
          "carrier": "Transportista",
          "eta": "ETA",
          "threat": "Amenaza",
          "details": "DETALLES"
        },
        "predictions": {
          "congestion": "Predicción de Congestión Portuaria",
          "rerouting": "Motor de Redirección Autónomo",
          "rerouting_desc": "El agente IA identifica la interrupción de la ruta SHP-9902. La redirección recomendada a través de Subic Bay aumenta la confianza de entrega en un 42%.",
          "approve": "Aprobar",
          "simulate": "Simular"
        }
      },
      "ai": {
        "title": "Comando Neuronal IA",
        "core_model": "Modelo Central: Gemini 3.1 Pro Integrado",
        "latency": "Latencia del Modelo",
        "inference": "Inferencia/Seg",
        "graph": {
          "title": "Gráfico de Estrategia Neuronal",
          "expand": "Expandir",
          "sync": "Sincronizar",
          "legend": {
            "active": "Activo",
            "critical": "Crítico"
          }
        },
        "processors": {
          "title": "Procesadores de Sub-Agentes"
        },
        "matrix": {
          "title": "Matriz de Confianza",
          "desc": "Calificación de precisión de inferencia en tiempo real en todos los nodos."
        },
        "stream": {
          "title": "Flujo de Inteligencia Cruda",
          "export": "Exportar .LOG"
        }
      },
      "analytics": {
        "title": "Línea de Tiempo y Rendimiento",
        "desc": "Análisis histórico detallado de eventos del sistema y precisión de coordinación.",
        "export": "Exportar Informe",
        "filter": "Filtrar",
        "efficiency": "Flujo de Eficiencia de Coordinación",
        "insight": {
          "title": "Información de Eficiencia",
          "desc": "El miércoles hubo una caída en el rendimiento debido a anomalías sincronizadas en los nodos de América del Norte y APAC. El auto-curado de IA mitigó el 84% del tiempo de inactividad potencial."
        },
        "weighting": "Ponderación de Gravedad",
        "log": "Línea de Tiempo del Registro de Inteligencia",
        "live_monitoring": "MONITOREO EN VIVO ACTIVO",
        "thresholds": {
          "critical": "Umbral Crítico",
          "high": "Prioridad Alta",
          "standard": "Sincronización Estándar"
        },
        "strategy": {
          "title": "Estrategia Trimestral",
          "report": "Informe Delta Q1.26"
        },
        "logs": {
          "log1": {
            "type": "Opt Logística",
            "title": "Cambio de Ruta: SHP-4451",
            "msg": "IA detectó celda de tormenta en el Mar del Norte. Buque desviado. Impacto ETA: +4h."
          },
          "log2": {
            "type": "Protocolo de Respuesta",
            "title": "Sensor Limpio: NYC-HUB",
            "msg": "Sensor del Gran Salón despejado. Mantenimiento confirmó falso positivo (niebla teatral)."
          },
          "log3": {
            "type": "Sincronización de Núcleo",
            "title": "Propagación Global de Nodos",
            "msg": "Coordinando actualizaciones de estado en 2.400 sensores en la región EMEA."
          },
          "log4": {
            "type": "Alerta de Salud",
            "title": "Anomalía: Resort de Dubái",
            "msg": "Múltiples informes de malestar gastrointestinal. IA sugiere triaje médico."
          }
        }
      },
      "ai_command": {
        "nodes": {
          "route_alpha": "Ruta Alfa",
          "delta_4": "Nodo Delta-4",
          "anomaly_sig": "Señal de Anomalía",
          "sync_cluster": "Clúster de Sincronización",
          "logistics_l9": "Logística L-9"
        },
        "agents": {
          "triage_core": "Clasificación-Núcleo",
          "predict_v3": "Predicción-V3",
          "sentry_a1": "Centinela-A1",
          "auth_bot": "Bot-Autenticación"
        },
        "tasks": {
          "validation": "Validación de Alertas",
          "simulation": "Simulación Logística",
          "monitoring": "Monitor de Salud",
          "identity": "Verificación de Identidad"
        },
        "status": {
          "active": "Activo",
          "processing": "Procesando",
          "standby": "En Espera"
        },
        "stream": {
          "logs": {
            "log1": "Core.Aegis: Inicializando sincronización de nodos Asia-East-1",
            "log2": "Prophet.V3: Varianza del vector de envío SHP-9021",
            "log3": "Sentry.Ops: Carga útil del incidente Piso 4. Triaje ACTIVO.",
            "log4": "Neural.Core: Pesos del modelo actualizados v4.2.1-Alpha",
            "log5": "Logistics.Opt: Ruta recalculada para Clúster EMEA."
          }
        }
      },
      "data": {
        "regions": {
          "asia_pacific": "Asia-Pacífico",
          "north_america": "América del Norte",
          "europe": "Europa",
          "middle_east": "Medio Oriente"
        },
        "status": {
          "in-transit": "En Tránsito",
          "delayed": "Retrasado",
          "delivered": "Entregado",
          "active": "Activo",
          "resolved": "Resuelto",
          "success": "Éxito",
          "idle": "Inactivo",
          "stable": "Estable",
          "extreme": "Extremo",
          "moderate": "Moderado",
          "high": "Alto",
          "processing": "Procesando",
          "standby": "En Espera"
        },
        "ports": {
          "singapore": "Puerto de Singapur",
          "rotterdam": "Puerta de Rotterdam",
          "los_angeles": "Terminal de Los Ángeles"
        },
        "incident_types": {
          "fire_alarm": "Alarma de Incendio Activada",
          "medical": "Emergencia Médica",
          "security": "Brecha de Seguridad Detectada",
          "system": "Anomalía de Red",
          "weather": "Interrupción Climática"
        },
        "severity": {
          "low": "Baja",
          "medium": "Media",
          "high": "Alta",
          "critical": "Crítica"
        },
        "cities": {
          "singapore": "Puerto de Singapur",
          "shanghai": "Shanghai, China",
          "dubai": "Dubai, EAU",
          "rotterdam": "Rotterdam, Países Bajos",
          "los_angeles": "Los Ángeles, EE. UU.",
          "london": "Londres, Reino Unido"
        },
        "locations": {
            "north_wing_floor_4": "Ala Norte, Piso 4",
            "poolside": "Área de la Piscina"
        },
        "messages": {
            "smoke_detected": "Humo detectado en el armario eléctrico. Puertas contra incendios activadas.",
            "heatstroke": "Huésped con signos de insolación. EMS contactado.",
            "typhoon": "Tifón en el Mar del Sur de China. Reruta necesaria."
        }
      }
    }
  },
  hi: {
    translation: {
      "nav": {
        "dashboard": "सिस्टम डैशबोर्ड",
        "logistics": "रसद केंद्र",
        "hospitality": "आतिथ्य केंद्र",
        "analytics": "केंद्रीय विश्लेषिकी",
        "command": "AI कमांड"
      },
      "ai_command": {
        "nodes": {
          "route_alpha": "रूट अल्फा",
          "delta_4": "नोड डेल्टा -4",
          "anomaly_sig": "विसंगति सिग्नल",
          "sync_cluster": "सिंक क्लस्टर",
          "logistics_l9": "रसद एल -9"
        },
        "agents": {
          "triage_core": "ट्राइएज-कोर",
          "predict_v3": "प्रेडिक्ट-V3",
          "sentry_a1": "सेंटी-A1",
          "auth_bot": "ऑथ-बॉट"
        },
        "tasks": {
          "validation": "अलर्ट सत्यापन",
          "simulation": "रसद सिमुलेशन",
          "monitoring": "स्वास्थ्य मॉनिटर",
          "identity": "पहचान सत्यापन"
        },
        "status": {
          "active": "सक्रिय",
          "processing": "प्रसंस्करण",
          "standby": "स्टैंडबाय"
        },
        "stream": {
          "logs": {
            "log1": "Core.Aegis: नोड सिंक एशिया-ईस्ट-1 शुरू किया जा रहा है",
            "log2": "Prophet.V3: शिपमेंट वेक्टर विचरण SHP-9021",
            "log3": "Sentry.Ops: घटना पेलोड फ्लोर 4. ट्राइएज सक्रिय है।",
            "log4": "Neural.Core: मॉडल वेट अपडेटेड v4.2.1-Alpha",
            "log5": "Logistics.Opt: EMEA क्लस्टर के लिए रूट पुनर्गणना की गई।"
          }
        }
      },
      "topbar": {
        "network_status": "नेटवर्क स्थिति: सुरक्षित",
        "active_nodes": "सक्रिय नोड्स",
        "ai_confidence": "AI विश्वास",
        "system_status": "प्रणाली स्थिति",
        "operational": "सक्रिय",
        "title": "संकट और आपूर्ति अनुकूलन"
      },
      "common": {
        "search": "वैश्विक डेटा खोजें...",
        "details": "विवरण",
        "actions": "कार्रवाई",
        "status": "स्थिति",
        "resolve": "समाधान करें",
        "confirm": "पुष्टि करें",
        "cancel": "रद्द करें",
        "all": "सभी",
        "active": "सक्रिय",
        "resolved": "सुलझाया गया",
        "search_zones": "क्षेत्र खोजें...",
        "manual_trigger": "मैनुअल आपातकालीन ट्रिगर",
        "view_logs": "लॉग देखें",
        "previous": "पिछला",
        "next": "अगला",
        "days": "दिन",
        "days_short": {
          "mon": "सोम",
          "tue": "मंगल",
          "wed": "बुध",
          "thu": "गुरु",
          "fri": "शुक्र",
          "sat": "शनि",
          "sun": "रवि"
        },
        "minutes_ago": "{{count}} मिनट पहले",
        "seconds_ago": "{{count}} सेकंड पहले",
        "stable": "स्थिर",
        "percent": "प्रतिशत",
        "info": "सूचना",
        "warn": "चेतावनी",
        "crit": "गंभीर",
        "sender_ops": "कमांड-ऑप्स",
        "low": "कम",
        "medium": "मध्यम",
        "high": "उच्च",
        "critical": "महत्वपूर्ण"
      },
      "hospitality": {
        "live_incidents": "लाइव घटनाएं",
        "tactical_overlay": "इंटरैक्टिव सामरिक ओवरले",
        "units_online": "इकाइयां ऑनलाइन",
        "situational_overview": "स्थितिजन्य अवलोकन",
        "emergency_dial": "आपातकालीन डायल",
        "issue_command": "कमांड जारी करें...",
        "broadcast": "यूनिट प्रसारित करें",
        "mark_resolved": "समाधान के रूप में चिह्नित करें",
        "response_management": "प्रतिक्रिया प्रबंधन",
        "ai_advisor": "AI न्यूरल सलाहकार",
        "triage_instructions": "ट्राइएज निर्देश",
        "threat_index": "खतरा सूचकांक",
        "deploy": "तैनात करें",
        "resolution_notes": "घटना समाधान नोट्स",
        "resolving": "समाधान कर रहा है",
        "action_summary": "कार्रवाई सारांश और नोट्स",
        "resolution_placeholder": "सुरक्षा बहाल करने के लिए उठाए गए कदमों का विवरण दें...",
        "alert": "सतर्क",
        "unit_status": "यूनิต स्थिति",
        "transit_to": "का मार्ग",
        "deployment_active": "तैनाती सक्रिय",
        "tactical_line": "सुरक्षित सामरिक रेखा",
        "no_comms": "कोई सक्रिय संचार नहीं",
        "nodes": {
          "ballroom": "ग्रैंड बॉलरूम",
          "poolside": "पूल के किनारे",
          "lobby": "मुख्य लॉबी",
          "north_wing": "उत्तर विंग",
          "south_wing": "दक्षिण विंग"
        },
        "responders": {
          "security": "सुरक्षा",
          "medical": "चिकित्सा",
          "fire": "अग्नि"
        }
      },
      "dashboard": {
        "overview": "सिस्टम अवलोकन",
        "real_time_status": "आतिथ्य नोड्स और वैश्विक आपूर्ति श्रृंखलाओं की वास्तविक समय स्थिति।",
        "last_sync": "अंतिम सिंक: {{time}} पहले",
        "metrics": {
          "hospitality_safety": "आतिथ्य सुरक्षा",
          "logistics_efficiency": "रसद दक्षता",
          "active_incidents": "सक्रिय घटनाएं",
          "ai_confidence": "AI विश्वास",
          "vs_last_24h": "पिछले 24 घंटों बनाम"
        },
        "charts": {
          "coordination": "क्रॉस-नेटवर्क समन्वय",
          "logistics_flow": "रसद प्रवाह",
          "crisis_intensity": "संकट तीव्रता",
          "risk_distribution": "क्षेत्रीय जोखिम वितरण",
          "view_risk_map": "जोखिम मानचित्र देखें"
        },
        "ai_triage": {
          "title": "लाइव AI ट्राइएज गतिविधि",
          "logs": {
            "log1": {
              "action": "ऑटो-रीरूटिंग SHP-9020",
              "details": "भीड़ के कारण शंघाई बंदरगाह से बचा गया"
            },
            "log2": {
              "action": "संकट अधिसूचना: H-बलि",
              "details": "ज़ोन बी के लिए निकासी प्रोटोकॉल शुरू किया गया"
            },
            "log3": {
              "action": "विसंगति का पता लगाना: नोड 04",
              "details": "कोल्ड-चेन स्टोरेज में सेंसर विचरण"
            }
          }
        },
        "global_status": {
          "title": "वैश्विक स्थिति",
          "interactive_node": "इंटरैक्टिव नोड ओवरले"
        }
      },
      "logistics": {
        "title": "वैश्विक रसद केंद्र",
        "active_vessels": "{{count}} सक्रिय जहाजों के लिए स्वायत्त निगरानी और जोखिम शमन।",
        "search_placeholder": "ट्रैकिंग आईडी खोजें...",
        "alerts": {
          "critical": "महत्वपूर्ण अलर्ट",
          "new_count": "{{count}} नया",
          "review_reroute": "रबूट विकल्प की समीक्षा करें"
        },
        "stats": {
          "transit_accuracy": "पारगमन सटीकता",
          "trend": "+1.2% रुझान",
          "avg_lead_time": "औसत लीड समय",
          "risk_exposure": "जोखिम जोखिम",
          "initiate_prediction": "भविष्यवाणी शुरू करें"
        },
        "table": {
          "active_shipments": "सक्रिय शिपमेंट",
          "tracking_id": "ट्रैकिंग आईडी",
          "route_info": "रूट जानकारी",
          "status": "वर्तमान स्थिति",
          "carrier": "वाहक",
          "eta": "ETA",
          "threat": "खतरा",
          "details": "विवरण"
        },
        "predictions": {
          "congestion": "पोर्ट भीड़ भविष्यवाणी",
          "rerouting": "स्वायत्त पुनर्रूटिंग इंजन",
          "rerouting_desc": "AI एजेंट SHP-9902 पथ व्यवधान की पहचान करता है। सुबिक बे के माध्यम से अनुशंसित पुनर्रूटिंग वितरण विश्वास को 42% बढ़ाता है।",
          "approve": "स्वीकार करें",
          "simulate": "सिमुलेट करें"
        }
      },
      "ai": {
        "title": "AI न्यूरल कमांड",
        "core_model": "कोर मॉडल: जेमिनी 3.1 प्रो एकीकृत",
        "latency": "मॉडल लेटेंसी",
        "inference": "अनुमान/सेकंड",
        "graph": {
          "title": "न्यूरल रणनीति ग्राफ",
          "expand": "विस्तार करें",
          "sync": "सिंक करें",
          "legend": {
            "active": "सक्रिय",
            "critical": "महत्वपूर्ण"
          }
        },
        "processors": {
          "title": "उप-एजेंट प्रोसेसर"
        },
        "matrix": {
          "title": "विश्वास मैट्रिक्स",
          "desc": "सभी नोड्स में वास्तविक समय अनुमान सटीकता रेटिंग।"
        },
        "stream": {
          "title": "रॉ इंटेलिजेंस स्ट्रीम",
          "export": "निर्यात .LOG"
        }
      },
      "analytics": {
        "title": "समयरेखा और प्रदर्शन",
        "desc": "सिस्टम घटनाओं और समन्वय सटीकता का विस्तृत ऐतिहासिक विश्लेषण।",
        "export": "रिपोर्ट निर्यात करें",
        "filter": "फ़िल्टर",
        "efficiency": "समन्वय दक्षता प्रवाह",
        "insight": {
          "title": "दक्षता अंतर्दृष्टि",
          "desc": "बुधवार को उत्तरी अमेरिका और APAC नोड्स में सिंक्रनाइज़ विसंगतियों के कारण प्रदर्शन में गिरावट देखी गई। AI सेल्फ-हीलिंग ने संभावित डाउनटाइम के 84% को कम कर दिया।"
        },
        "weighting": "गंभीरता भार",
        "log": "इंटेलिजेंस लॉग समयरेखा",
        "live_monitoring": "लाइव मॉनिटरिंग सक्रिय",
        "thresholds": {
          "critical": "महत्वपूर्ण सीमा",
          "high": "उच्च प्राथमिकता",
          "standard": "मानक सिंक"
        },
        "strategy": {
          "title": "त्रैमासिक रणनीति",
          "report": "डेल्टा रिपोर्ट Q1.26"
        },
        "logs": {
          "log1": {
            "type": "लॉजिस्टिक्स ऑप्ट",
            "title": "रूट शिफ्ट: SHP-4451",
            "msg": "AI ने उत्तरी सागर में तूफान का पता लगाया। जहाज का मार्ग बदला गया। ETA प्रभाव: +4 घंटे।"
          },
          "log2": {
            "type": "प्रतिक्रिया प्रोटोकॉल",
            "title": "सेंसर स्पष्ट: NYC-HUB",
            "msg": "बॉलरूम सेंसर साफ हो गया। रखरखाव ने गलत सकारात्मक (नाटकीय कोहरा) की पुष्टि की।"
          },
          "log3": {
            "type": "कोर सिंक",
            "title": "वैश्विक नोड प्रसार",
            "msg": "EMEA क्षेत्र में 2,400 सेंसरों में राज्य अपडेट का समन्वय।"
          },
          "log4": {
            "type": "स्वास्थ्य चेतावनी",
            "title": "विसंगति: दुबई रिज़ॉर्ट",
            "msg": "गैस्ट्रो-आंत्र संकट की कई रिपोर्टें। AI मेडिकल ट्राइएज का सुझाव देता है।"
          }
        }
      },
      "data": {
        "regions": {
          "asia_pacific": "एशिया पैसिफिक",
          "north_america": "उत्तरी अमेरिका",
          "europe": "यूरोप",
          "middle_east": "मध्य पूर्व"
        },
        "status": {
          "in-transit": "ट्रांजिट में",
          "delayed": "देरी",
          "delivered": "पहुंचाया गया",
          "active": "सक्रिय",
          "resolved": "सुलझाया गया",
          "success": "सफल",
          "idle": "IDLE",
          "extreme": "अत्यधिक",
          "moderate": "मध्यम",
          "high": "उच्च",
          "processing": "प्रसंस्करण",
          "standby": "स्टैंडबाय"
        },
        "ports": {
          "singapore": "सिंगापुर बंदरगाह",
          "rotterdam": "रॉटरडैम गेटवे",
          "los_angeles": "लॉस एंजिल्स टर्मिनल"
        },
        "incident_types": {
          "fire_alarm": "फायर अलार्म ट्रिगर",
          "medical": "मेडिकल इमरजेंसी",
          "security": "सुरक्षा उल्लंघन",
          "system": "नेटवर्क विसंगति",
          "weather": "मौसम व्यवधान"
        },
        "severity": {
          "low": "कम",
          "medium": "मध्यम",
          "high": "उच्च",
          "critical": "महत्वपूर्ण"
        },
        "cities": {
          "singapore": "सिंगापुर बंदरगाह",
          "shanghai": "शंघाई, चीन",
          "dubai": "दुबई, यूएई",
          "rotterdam": "रॉटरडैम, एनएल",
          "los_angeles": "लॉस एंजिल्स, यूएस",
          "london": "लंदन, यूके"
        },
        "locations": {
            "north_wing_floor_4": "उत्तर विंग, मंजिल 4",
            "poolside": "पूल क्षेत्र"
        },
        "messages": {
            "smoke_detected": "इलेक्ट्रिकल क्लोसेट में धुआं पाया गया। स्वचालित फायर दरवाजे लगे हुए हैं।",
            "heatstroke": "अतिथि लू लगने के लक्षण दिखा रहा है। ईएमएस से संपर्क किया गया।",
            "typhoon": "दक्षिण चीन सागर में तूफान का गठन; मार्ग बदलने की आवश्यकता है।"
        }
      }
    }
  },
  te: {
    translation: {
      "nav": {
        "logistics": "లాజిస్టిక్స్ హబ్",
        "hospitality": "హాస్ಪಿಟాలిటీ హబ్",
        "analytics": "సెంట్రల్ అనలిటిక్స్",
        "command": "AI కమాండ్"
      },
      "ai_command": {
        "nodes": {
          "route_alpha": "రూట్ ఆల్ఫా",
          "delta_4": "నోడ్ డెల్టా-4",
          "anomaly_sig": "క్రమరాహిత్యం సిగ్నల్",
          "sync_cluster": "సింక్ క్ಲస్టర్",
          "logistics_l9": "లాజిస్టిక్స్ L-9"
        },
        "agents": {
          "triage_core": "ట్రైయేజ్-కోర్",
          "predict_v3": "ప్రెడిక్ట్-V3",
          "sentry_a1": "సెంట్రీ-A1",
          "auth_bot": "ఆథ్-బాట్"
        },
        "tasks": {
          "validation": "అలర్ట్ ధృవీకరణ",
          "simulation": "లాజిస్టిక్స్ సిమ్యులేషన్",
          "monitoring": "హెల్త్ మానిటర్",
          "identity": "గుర్తింపు ధృవీకరణ"
        },
        "status": {
          "active": "యాక్టివ్",
          "processing": "ప్రాసెసింగ్",
          "standby": "స్టాండ్‌బై"
        },
        "stream": {
          "logs": {
            "log1": "Core.Aegis: నోడ్ సింక్ ఆసియా-ఈస్ట్-1 ప్రారంభించబడుతోంది",
            "log2": "Prophet.V3: షిప్‌మెంట్ వెక్టర్ వైవిధ్యం SHP-9021",
            "log3": "Sentry.Ops: ఇన్సిడెంట్ పేలోడ్ ఫ్లోర్ 4. ట్రైయేజ్ యాక్టివ్‌గా ఉంది.",
            "log4": "Neural.Core: మోడల్ వెయిట్స్ అప్‌డేట్ చేయబడ్డాయి v4.2.1-Alpha",
            "log5": "Logistics.Opt: EMEA క్లస్టర్ కోసం రూట్ పునఃలెక్కింపు చేయబడింది."
          }
        }
      },
      "topbar": {
        "network_status": "నెట్‌వర్క్ స్థితి: సురక్షితం",
        "active_nodes": "యాక్టివ్ నోడ్స్",
        "ai_confidence": "AI కాన్ఫిడెన్స్",
        "system_status": "సిస్టమ్ స్థితి",
        "operational": "అందుబాటులో ఉంది",
        "title": "సంక్షోభం & సరఫరా ఆప్టిమైజేషన్"
      },
      "common": {
        "search": "గ్లోబల్ డేటాను వెతకండి...",
        "details": "వివరాలు",
        "actions": "చర్యలు",
        "status": "స్థితి",
        "resolve": "పరిష్కరించండి",
        "confirm": "ధృవీకరించండి",
        "cancel": "రద్దు చేయండి",
        "all": "అన్నీ",
        "active": "యాక్టివ్",
        "resolved": "పరిష్కరించబడింది",
        "search_zones": "జోన్లను వెతకండి...",
        "manual_trigger": "మాన్యువల్ అత్యవసర ట్రిగ్గర్",
        "view_logs": "లాగ్‌లను చూడండి",
        "previous": "మునుపటి",
        "next": "తరువాతి",
        "days": "రోజులు",
        "days_short": {
          "mon": "సోమ",
          "tue": "మంగళ",
          "wed": "బుధ",
          "thu": "గురు",
          "fri": "శుక్ర",
          "sat": "శని",
          "sun": "ఆది"
        },
        "minutes_ago": "{{count}} నిమిషాల క్రితం",
        "seconds_ago": "{{count}} సెకన్ల క్రితం",
        "stable": "స్థిరంగా",
        "percent": "శాతం",
        "info": "సమాచారం",
        "warn": "హెచ్చరిక",
        "crit": "తీవ్రం",
        "sender_ops": "కమాండ్-ఆప్స్",
        "low": "తక్కువ",
        "medium": "మధ్యస్థం",
        "high": "అధికం",
        "critical": "క్లిష్టమైనది"
      },
      "hospitality": {
        "live_incidents": "లైవ్ సంఘటనలు",
        "tactical_overlay": "ఇంటరాక్టివ్ టాక్టికల్ ఓవర్లే",
        "units_online": "యూనిట్లు ఆన్‌లైన్‌లో ఉన్నాయి",
        "situational_overview": "పరిస్థితి అవలోకనం",
        "emergency_dial": "అత్యవసర డయల్",
        "issue_command": "కమాండ్ జారీ చేయండి...",
        "broadcast": "యూనిట్ ప్రసారం",
        "mark_resolved": "పరిష్కరించబడినట్లుగా గుర్తించండి",
        "response_management": "ప్రతిస్పందన నిర్వహణ",
        "ai_advisor": "AI న్యూరల్ అడ్వైజర్",
        "triage_instructions": "ట్రైయేజ్ సూచనలు",
        "threat_index": "ముప్పు సూచిక",
        "deploy": "మోహరించు",
        "resolution_notes": "సంఘటన పరిష్కార గమనికలు",
        "resolving": "పరిష్కరిస్తోంది",
        "action_summary": "చర్య సారాంశం & గమనికలు",
        "resolution_placeholder": "భద్రతను పునరుద్ధరించడానికి తీసుకున్న చర్యలను వివరించండి...",
        "alert": "అలర్ట్",
        "unit_status": "యూనిట్ స్థితి",
        "transit_to": "కు వెళుతోంది",
        "deployment_active": "మోహరింపు యాక్టివ్‌గా ఉంది",
        "tactical_line": "సురక్షిత టాక్టికల్ లైన్",
        "no_comms": "యాక్టివ్ కమ్యూనికేషన్స్ లేవు",
        "nodes": {
          "ballroom": "గ్రాండ్ బాల్‌రూమ్",
          "poolside": "పూల్‌సైడ్",
          "lobby": "మెయిన్ లాబీ",
          "north_wing": "నార్త్ వింగ్",
          "south_wing": "సౌత్ వింగ్"
        },
        "responders": {
          "security": "సెక్యూరిటీ",
          "medical": "మెడికల్",
          "fire": "ఫైర్"
        }
      },
      "dashboard": {
        "overview": "సిస్టమ్ అవలోకనం",
        "real_time_status": "హాస్పిటాలిటీ నోడ్స్ మరియు గ్లోబల్ సప్లై చైన్ల నిజ-సమయ స్థితి.",
        "last_sync": "చివరి సమకాలీకరణ: {{time}} క్రితం",
        "metrics": {
          "hospitality_safety": "హాస్పిటాలిటీ భద్రత",
          "logistics_efficiency": "లాజిస్టిక్స్ సామర్థ్యం",
          "active_incidents": "యాక్టివ్ సంఘటనలు",
          "ai_confidence": "AI కాన్ఫిడెన్స్",
          "vs_last_24h": "గత 24 గంటల కంటే"
        },
        "charts": {
          "coordination": "క్రాస్-నెట్‌వర్క్ సమన్వయం",
          "logistics_flow": "లాజిస్టిక్స్ ఫ్లో",
          "crisis_intensity": "సంక్షోభ తీవ్రత",
          "risk_distribution": "ప్రాంతీయ రిస్క్ పంపిణీ",
          "view_risk_map": "రిస్క్ మ్యాప్‌ను చూడండి"
        },
        "ai_triage": {
          "title": "లైవ్ AI ట్రైయేజ్ యాక్టివిటీ",
          "logs": {
            "log1": {
              "action": "ఆటో-రీరౌటింగ్ SHP-9020",
              "details": "రద్దీ కారణంగా షాంఘై పోర్ట్‌ను దాటవేశారు"
            },
            "log2": {
              "action": "సంక్షోభ నోటిఫికేషన్: H-బాలి",
              "details": "జోన్ B కోసం తరలింపు ప్రోటోకాల్ ప్రారంభించబడింది"
            },
            "log3": {
              "action": "క్రమరాహిత్యం గుర్తింపు: నోడ్ 04",
              "details": "కోల్డ్-చైన్ స్టోరేజ్‌లో సెన్సార్ వ్యత్యాసం"
            }
          }
        },
        "global_status": {
          "title": "గ్లోబల్ స్టేటస్",
          "interactive_node": "ఇంటరాక్టివ్ నోడ్ ఓవర్లే"
        }
      },
      "logistics": {
        "title": "గ్లోబల్ లాజిస్టిక్స్ హబ్",
        "active_vessels": "{{count}} యాక్టివ్ షిప్‌ల కోసం స్వయంప్రతిపత్తి పర్యవేక్షణ మరియు రిస్క్ తగ్గింపు.",
        "search_placeholder": "ట్రాకింగ్ IDని వెతకండి...",
        "alerts": {
          "critical": "క్లిష్టమైన హెచ్చరికలు",
          "new_count": "{{count}} కొత్తవి",
          "review_reroute": "రీరౌట్ ఆప్షన్‌ను సమీక్షించండి"
        },
        "stats": {
          "transit_accuracy": "ట్రాన్సిట్ ఖచ్చితత్వం",
          "trend": "+1.2% ట్రెండ్",
          "avg_lead_time": "సగటు లీడ్ సమయం",
          "risk_exposure": "రిస్క్ ఎక్స్‌పోజర్",
          "initiate_prediction": "అంచనాను ప్రారంభించండి"
        },
        "table": {
          "active_shipments": "యాక్టివ్ షిప్‌మెంట్లు",
          "tracking_id": "ట్రాకింగ్ ID",
          "route_info": "రూట్ సమాచారం",
          "status": "ప్రస్తుత స్థితి",
          "carrier": "క్యారియర్",
          "eta": "ETA",
          "threat": "ముప్పు",
          "details": "వివరాలు"
        },
        "predictions": {
          "congestion": "పోర్ట్ రద్దీ అంచనా",
          "rerouting": "స్వయంప్రతిపత్తి రీరౌటింగ్ ఇంజిన్",
          "rerouting_desc": "AI ఏజెంట్ SHP-9902 పాత్ అంతరాయాన్ని గుర్తిస్తుంది. సుబిక్ బే ద్వారా సిఫార్సు చేయబడిన రీరೌటింగ్ డెలివరీ నమ్మకాన్ని 42% పెంచుతుంది.",
          "approve": "ఆమోదించు",
          "simulate": "సిమ్యులేట్"
        }
      },
      "ai": {
        "title": "AI న్యూరల్ కమాండ్",
        "core_model": "కోర్ మోడల్: జెమిని 3.1 ప్రో ఇంటిగ్రేటెడ్",
        "latency": "మోడల్ లేటెన్సీ",
        "inference": "ఇన్ఫరెన్స్/సెకను",
        "graph": {
          "title": "న్యూరల్ స్ట్రాటజీ గ్రాఫ్",
          "expand": "విస్తరించు",
          "sync": "సమకాలీకరించు",
          "legend": {
            "active": "యాక్టివ్",
            "critical": "క్లిష్టమైనవి"
          }
        },
        "processors": {
          "title": "సబ్-ఏజెంట్ ప్రాసెసర్లు"
        },
        "matrix": {
          "title": "కాన్ఫిడెన్స్ మ్యాట్రిక్స్",
          "desc": "అన్ని నోడ్లలో రియల్-టైమ్ ఇన్ఫరెన్స్ ఖచ్చితత్వ రేటింగ్."
        },
        "stream": {
          "title": "రా ఇంటెలిజెన్స్ స్ట్రీమ్",
          "export": "ఎగుమతి .LOG"
        }
      },
      "analytics": {
        "title": "టైమ్‌లైన్ & పనితీరు",
        "desc": "సిస్టమ్ ఈవెంట్‌లు మరియు సమన్వయ ఖచ్చితత్వం యొక్క వివరణాత్మక చారిత్రక విశ్లేషణ.",
        "export": "రిపోర్ట్ ఎగుమతి",
        "filter": "ఫిల్టర్",
        "efficiency": "సమన్వయ సామర్థ్యం ఫ్లో",
        "insight": {
          "title": "సామర్థ్యం అంతర్దృష్టి",
          "desc": "ఉత్తర అమెరికా మరియు APAC నోడ్లలో సమకాలీకరించబడిన క్రమరాహిత్యాల కారణంగా బుధవారం పనితీరులో తగ్గుదల కనిపించింది. AI సెల్ఫ్-హీలింగ్ 84% పొటెన్షియల్ డౌన్‌టైమ్‌ను తగ్గించింది."
        },
        "weighting": "తీవ్రత వెయిటింగ్",
        "log": "ఇంటెలిజెన్స్ లాగ్ టైమ్‌లైన్",
        "live_monitoring": "లైవ్ మానిటరింగ్ యాక్టివ్"
      },
      "data": {
        "regions": {
          "asia_pacific": "ఆసియా పసిఫిక్",
          "north_america": "ఉత్తర అమెరికా",
          "europe": "యూరప్",
          "middle_east": "మధ్య ప్రాచ్యం"
        },
        "status": {
          "in-transit": "ట్రాన్సిట్‌లో ఉంది",
          "delayed": "ఆలస్యమైంది",
          "delivered": "డెలివరీ చేయబడింది",
          "active": "యాక్టివ్",
          "resolved": "పరిష్కరించబడింది",
          "success": "సక్సెస్",
          "idle": "IDLE",
          "extreme": "తీవ్రమైన",
          "moderate": "మధ్యస్థం",
          "high": "అధికం",
          "processing": "ప్రాసెసింగ్",
          "standby": "స్టాండ్‌బై"
        },
        "ports": {
          "singapore": "సింగపూర్ పోర్ట్",
          "rotterdam": "రోటర్‌డ్యామ్ గేట్‌వే",
          "los_angeles": "లాస్ ఏంజిల్స్ టెర్మినల్"
        },
        "incident_types": {
          "fire_alarm": "ఫైర్ అలారం మోగింది",
          "medical": "మెడికల్ ఎమర్జెన్సీ",
          "security": "సెక్యూరిటీ బ్రీచ్ కనుగొనబడింది",
          "system": "నెట్‌వర్క్ క్రమరాహిత్యం",
          "weather": "వాతావరణ అంతరాయం"
        },
        "severity": {
          "low": "తక్కువ",
          "medium": "మధ్యస్థం",
          "high": "అధికం",
          "critical": "క్లిష్టమైనది"
        }
      }
    }
  },
  ta: {
    translation: {
      "nav": {
        "dashboard": "கணினி டாஷ்போர்டு",
        "logistics": "தளவாட மையம்",
        "hospitality": "விருந்தோம்பல் மையம்",
        "analytics": "மத்திய பகுப்பாய்வு",
        "command": "AI கட்டளை"
      },
      "ai_command": {
        "nodes": {
          "route_alpha": "பாதை ஆல்பா",
          "delta_4": "முனை டெல்டா-4",
          "anomaly_sig": "முரண்பாடு சிக்னல்",
          "sync_cluster": "ஒத்திசைவு கிளஸ்டர்",
          "logistics_l9": "தளவாடங்கள் L-9"
        },
        "agents": {
          "triage_core": "ட்ரைஜ்-கோர்",
          "predict_v3": "முன்கணிப்பு-V3",
          "sentry_a1": "சென்ட்ரி-A1",
          "auth_bot": "ஆத்-பாட்"
        },
        "tasks": {
          "validation": "எச்சரிக்கை சரிபார்ப்பு",
          "simulation": "தளவாடங்கள் உருவகப்படுத்துதல்",
          "monitoring": "ஆரோக்கிய கண்காணிப்பு",
          "identity": "அடையாள சரிபார்ப்பு"
        },
        "status": {
          "active": "செயலில்",
          "processing": "செயலாக்கம்",
          "standby": "காத்திருப்பு"
        },
        "stream": {
          "logs": {
            "log1": "Core.Aegis: முனை ஒத்திசைவு ஆசியா-கிழக்கு-1 தொடங்கப்படுகிறது",
            "log2": "Prophet.V3: ஏற்றுமதி திசையன் மாறுபாடு SHP-9021",
            "log3": "Sentry.Ops: சம்பவ பேலோட் தளம் 4. ட்ரைஜ் செயலில் உள்ளது.",
            "log4": "Neural.Core: மாதிரி எடைகள் புதுப்பிக்கப்பட்டன v4.2.1-Alpha",
            "log5": "Logistics.Opt: EMEA கிளஸ்டருக்கான பாதை மீண்டும் கணக்கிடப்பட்டது."
          }
        }
      },
      "topbar": {
        "network_status": "பிணைய நிலை: பாதுகாப்பானது",
        "active_nodes": "செயலில் உள்ள முனைகள்",
        "ai_confidence": "AI நம்பிக்கை",
        "system_status": "கணினி நிலை",
        "operational": "செயல்பாட்டில் உள்ளது",
        "title": "நெருக்கடி மற்றும் விநியோக மேம்படுத்தல்"
      },
      "common": {
        "search": "உலகளாவிய தரவைத் தேடுங்கள்...",
        "details": "விவரங்கள்",
        "actions": "நடவடிக்கைகள்",
        "status": "நிலை",
        "resolve": "தீர்வு காண்க",
        "confirm": "உறுதிப்படுத்து",
        "cancel": "ரத்துசெய்",
        "all": "அனைத்தும்",
        "active": "செயலில்",
        "resolved": "தீர்க்கப்பட்டது",
        "search_zones": "மண்டலங்களைத் தேடுங்கள்...",
        "manual_trigger": "கையேடு அவசர தூண்டுதல்",
        "view_logs": "பதிவுகளைப் காண்க",
        "previous": "முந்தைய",
        "next": "அடுத்தது",
        "days": "நாட்கள்",
        "days_short": {
          "mon": "திங்கள்",
          "tue": "செவ்வாய்",
          "wed": "புதன்",
          "thu": "வியாழன்",
          "fri": "வெள்ளி",
          "sat": "சனி",
          "sun": "ஞாயிறு"
        },
        "minutes_ago": "{{count}} நிமிடங்களுக்கு முன்பு",
        "seconds_ago": "{{count}} வினாடிகளுக்கு முன்பு",
        "stable": "நிலையானது",
        "percent": "சதவீதம்",
        "info": "தகவல்",
        "warn": "எச்சரிக்கை",
        "crit": "தீவிரம்",
        "sender_ops": "கமாண்ட்-ஆப்ஸ்",
        "low": "குறைந்த",
        "medium": "நடுத்தர",
        "high": "அதிக",
        "critical": "முக்கியமான"
      },
      "hospitality": {
        "live_incidents": "நேரடி சம்பவங்கள்",
        "tactical_overlay": "ஊடாடும் தந்திரோபாய மேலோட்டம்",
        "units_online": "ஆன்லைனில் உள்ள அலகுகள்",
        "situational_overview": "சூழ்நிலை கண்ணோட்டம்",
        "emergency_dial": "அவசர அழைப்பு",
        "issue_command": "கட்டளையிடவும்...",
        "broadcast": "அலகை ஒளிபரப்பவும்",
        "mark_resolved": "Mark as Resolved",
        "response_management": "பதில் மேலாண்மை",
        "ai_advisor": "AI நரம்பியல் ஆலோசகர்",
        "triage_instructions": "ட்ரைஜ் வழிமுறைகள்",
        "threat_index": "அச்சுறுத்தல் குறியீடு",
        "deploy": "வரிசைப்படுத்து",
        "resolution_notes": "சம்பவ தீர்வு குறிப்புகள்",
        "resolving": "தீர்க்கிறது",
        "action_summary": "நடவடிக்கை சுருக்கம் மற்றும் குறிப்புகள்",
        "resolution_placeholder": "பாதுகாப்பை மீட்டெடுக்க எடுக்கப்பட்ட நடவடிக்கைகளை விவரிக்கவும்...",
        "alert": "எச்சரிக்கை",
        "unit_status": "அலகு நிலை",
        "transit_to": "செல்லும் பாதை",
        "deployment_active": "வரிசைப்படுத்தல் செயலில் உள்ளது",
        "tactical_line": "பாதுகாப்பான தந்திரோபாய வரிசை",
        "no_comms": "செயலில் உள்ள தகவல்தொடர்புகள் இல்லை",
        "nodes": {
          "ballroom": "கிராண்ட் பால்ரூம்",
          "poolside": "பூல்சைடு",
          "lobby": "முக்கிய லாபி",
          "north_wing": "வடக்குப் பிரிவு",
          "south_wing": "தெற்குப் பிரிவு"
        },
        "responders": {
          "security": "பாதுகாப்பு",
          "medical": "மருத்துவம்",
          "fire": "தீயணைப்பு"
        }
      },
      "dashboard": {
        "overview": "கணினி மேலோட்டம்",
        "real_time_status": "விருந்தோம்பல் முனைகள் மற்றும் உலகளாவிய விநியோகச் சங்கிலிகளின் நிகழ்நேர நிலை.",
        "last_sync": "கடைசி ஒத்திசைவு: {{time}} முன்பு",
        "metrics": {
          "hospitality_safety": "விருந்தோம்பல் பாதுகாப்பு",
          "logistics_efficiency": "தளவாட செயல்திறன்",
          "active_incidents": "செயலில் உள்ள சம்பவங்கள்",
          "ai_confidence": "AI நம்பிக்கை",
          "vs_last_24h": "கடந்த 24 மணிநேரத்துடன் ஒப்பிடும்போது"
        },
        "charts": {
          "coordination": "குறுக்கு-பிணைய ஒருங்கிணைப்பு",
          "logistics_flow": "தளவாட ஓட்டம்",
          "crisis_intensity": "நெருக்கடி தீவிரம்",
          "risk_distribution": "மண்டல இடர் விநியோகம்",
          "view_risk_map": "இடர் வரைபடத்தைப் பார்க்கவும்"
        },
        "ai_triage": {
          "title": "நேரடி AI ட்ரைஜ் செயல்பாடு",
          "logs": {
            "log1": {
              "action": "தானியங்கி மறுமார்க்கம் SHP-9020",
              "details": "நெரிசல் காரணமாக ஷாங்காய் துறைமுகம் தவிர்க்கப்பட்டது"
            },
            "log2": {
              "action": "நெருக்கடி அறிவிப்பு: H-பாலி",
              "details": "மண்டலம் B க்கான வெளியேற்ற நெறிமுறை தொடங்கப்பட்டது"
            },
            "log3": {
              "action": "முரண்பாடு கண்டறிதல்: முனை 04",
              "details": "குளிர்-சங்கிலி சேமிப்பில் சென்சார் மாறுபாடு"
            }
          }
        },
        "global_status": {
          "title": "உலகளாவிய நிலை",
          "interactive_node": "ஊடாடும் முனை மேலடுக்கு"
        }
      },
      "logistics": {
        "title": "உலகளாவிய தளவாட மையம்",
        "active_vessels": "{{count}} செயலில் உள்ள கப்பல்களுக்கான தன்னாட்சி கண்காணிப்பு மற்றும் இடர் தணிப்பு.",
        "search_placeholder": "கண்காணிப்பு ஐடியைத் தேடுங்கள்...",
        "alerts": {
          "critical": "முக்கியமான விழிப்பூட்டல்கள்",
          "new_count": "{{count}} புதியது",
          "review_reroute": "மறுமார்க்க விருப்பத்தை மதிப்பாய்வு செய்யவும்"
        },
        "stats": {
          "transit_accuracy": "போக்குவரத்து துல்லியம்",
          "trend": "+1.2% போக்கு",
          "avg_lead_time": "சராசரி முன்னணி நேரம்",
          "risk_exposure": "இடர் வெளிப்பாடு",
          "initiate_prediction": "முன்கணிப்பைத் தொடங்கவும்"
        },
        "table": {
          "active_shipments": "செயலில் உள்ள ஏற்றுமதிகள்",
          "tracking_id": "கண்காணிப்பு ஐடி",
          "route_info": "பாதை தகவல்",
          "status": "தற்போதைய நிலை",
          "carrier": "கேரியர்",
          "eta": "ETA",
          "threat": "அச்சுறுத்தல்",
          "details": "விவரங்கள்"
        },
        "predictions": {
          "congestion": "துறைமுக நெரிசல் முன்கணிப்பு",
          "rerouting": "தன்னாட்சி மறுமார்க்க இயந்திரம்",
          "rerouting_desc": "AI முகவர் SHP-9902 பாதை இடையూறுகளைக் கண்டறிகிறார். சுபிக் விரிகுடா வழியாக பரிந்துரைக்கப்பட்ட மறுமார்க்கம் விநியோக நம்பிக்கையை 42% அதிகரிக்கிறது.",
          "approve": "அங்கீகரிக்கவும்",
          "simulate": "உருவகப்படுத்தவும்"
        }
      },
      "ai": {
        "title": "AI நரம்பியல் கட்டளை",
        "core_model": "முக்கிய மாதிரி: ஜெமினி 3.1 ப்ரோ ஒருங்கிணைக்கப்பட்டது",
        "latency": "மாதிரி தாமதம்",
        "inference": "ஊகம்/வினாடி",
        "graph": {
          "title": "நரம்பியல் உத்தி வரைபடம்",
          "expand": "விரிவாக்கு",
          "sync": "ஒத்திசை",
          "legend": {
            "active": "செயலில்",
            "critical": "முக்கியமானது"
          }
        },
        "processors": {
          "title": "துணை முகவர் செயலிகள்"
        },
        "matrix": {
          "title": "நம்பிக்கை மேட்ரிக்ஸ்",
          "desc": "அனைத்து முனைகளிலும் நிகழ்நேர ஊகத் துல்லிய மதிப்பீடு."
        },
        "stream": {
          "title": "மூல நுண்ணறிவு ஸ்ட்ரீம்",
          "export": "ஏற்றுமதி .LOG"
        }
      },
      "analytics": {
        "title": "காலவரிசை மற்றும் செயல்திறன்",
        "desc": "கணினி நிகழ்வுகள் and ஒருங்கிணைப்பு துல்லியத்தின் விரிவான வரலாற்று பகுப்பாய்வு.",
        "export": "அறிக்கையை ஏற்றுமதி செய்",
        "filter": "வடிகட்டி",
        "efficiency": "ஒருங்கிணைப்பு செயல்திறன் ஓட்டம்",
        "insight": {
          "title": "செயல்திறன் நுண்ணறிவு",
          "desc": "வட அமெரிக்கா மற்றும் APAC முனைகளில் ஒத்திசைக்கப்பட்ட முரண்பாடுகள் காரணமாக புதன்கிழமை செயல்திறன் குறைந்தது. AI சுய-குணப்படுத்துதல் 84% சாத்தியமான வேலையில்லா நேரத்தைத் தணித்தது."
        },
        "weighting": "தீவிர எடை",
        "log": "நுண்ணறிவு பதிவு காலவரிசை",
        "live_monitoring": "நேரடி கண்காணிப்பு செயல்பாட்டில் உள்ளது",
        "thresholds": {
          "critical": "முக்கிய வாசலில்",
          "high": "அதிமுக்கியத்துவம்",
          "standard": "நிலையான ஒத்திசைவு"
        },
        "strategy": {
          "title": "காலாண்டு உத்தி",
          "report": "டெல்டா அறிக்கை Q1.26"
        },
        "logs": {
          "log1": {
            "type": "தளவாடங்கள் தேர்வு",
            "title": "பாதை மாற்றம்: SHP-4451",
            "msg": "வட கடலில் புயல் இருப்பதை AI கண்டறிந்தது. கப்பல் மறுமார்க்கம் செய்யப்பட்டது. ETA தாக்கம்: +4 மணிநேரம்."
          },
          "log2": {
            "type": "பதில் நெறிமுறை",
            "title": "சென்சார் தெளிவானது: NYC-HUB",
            "msg": "பால்ரூம் சென்சார் சரி செய்யப்பட்டது. பராமரிப்பு தவறான பாசிட்டிவை உறுதிப்படுத்தியது."
          },
          "log3": {
            "type": "கோர் ஒத்திசைவு",
            "title": "உலகளாவிய முனை பரவல்",
            "msg": "EMEA பிராந்தியத்தில் 2,400 சென்சார்களில் நிலை புதுப்பிப்புகளை ஒருங்கிணைத்தல்."
          },
          "log4": {
            "type": "சுகாதார எச்சரிக்கை",
            "title": "முரண்பாடு: துபாய் ரிசார்ட்",
            "msg": "பல இரைப்பை-குடல் கோளாறு அறிக்கைகள். AI மருத்துவ பரிசோதனையை பரிந்துரைக்கிறது."
          }
        }
      },
      "data": {
        "regions": {
          "asia_pacific": "ஆசியா பசிபிக்",
          "north_america": "வட அமெரிக்கா",
          "europe": "ஐரோப்பா",
          "middle_east": "மத்திய கிழக்கு"
        },
        "status": {
          "in-transit": "போக்குவரத்தில் உள்ளது",
          "delayed": "தாமதமானது",
          "delivered": "வழங்கப்பட்டது",
          "active": "செயலில்",
          "resolved": "தீர்க்கப்பட்டது",
          "success": "வெற்றி",
          "idle": "IDLE",
          "extreme": "தீவிரமானது",
          "moderate": "நடுத்தரமானது",
          "high": "அதிக",
          "processing": "செயலாக்கம்",
          "standby": "காத்திருப்பு"
        },
        "ports": {
          "singapore": "சிங்கப்பூர் துறைமுகம்",
          "rotterdam": "ரோட்டர்டாம் நுழைவாயில்",
          "los_angeles": "லாஸ் ஏஞ்சல்ஸ் முனையம்"
        },
        "incident_types": {
          "fire_alarm": "தீ எச்சரிக்கை",
          "medical": "மருத்துவ அவசரநிலை",
          "security": "பாதுகாப்பு மீறல்",
          "system": "பிணைய முரண்பாடு",
          "weather": "வானிலை இடையூறு"
        },
        "severity": {
          "low": "குறைந்த",
          "medium": "நடுத்தர",
          "high": "அதிக",
          "critical": "முக்கியமான"
        },
        "cities": {
          "singapore": "சிங்கப்பூர் துறைமுகம்",
          "shanghai": "ஷாங்காய், சீனா",
          "dubai": "துபாய், யுஏஇ",
          "rotterdam": "ரோட்டர்டாம், என்எல்",
          "los_angeles": "லாஸ் ஏஞ்சல்ஸ், யுஎஸ்",
          "london": "லண்டன், யுகே"
        },
        "locations": {
            "north_wing_floor_4": "வடக்குப் பிரிவு, தளம் 4",
            "poolside": "குளம் பகுதி"
        },
        "messages": {
            "smoke_detected": "மின்சார அறையில் புகை கண்டறியப்பட்டது. தானியங்கி தீயணைப்பு கதவுகள் இயக்கப்பட்டன.",
            "heatstroke": "விருந்தினருக்கு வெப்பத்தாக்கத்தின் அறிகுறிகள் தெரிகிறது. EMS தொடர்பு கொள்ளப்பட்டது.",
            "typhoon": "தென் சீனக் கடலில் புயல் உருவானது; பாதை மாற்றம் தேவை."
        }
      }
    }
  },
  kn: {
    translation: {
      "nav": {
        "dashboard": "ಸಿಸ್ಟಮ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        "logistics": "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಹಬ್",
        "hospitality": "ಹಾಸ್ಪಿಟಾಲಿಟಿ ಹಬ್",
        "analytics": "ಕೇಂದ್ರೀಯ ವಿಶ್ಲೇಷಣೆ",
        "command": "AI ಕಮಾಂಡ್"
      },
      "topbar": {
        "network_status": "ನೆಟ್‌ವರ್ಕ್ ಸ್ಥಿತಿ: ಸೇಫ್",
        "active_nodes": "ಸಕ್ರಿಯ ನೋಡ್‌ಗಳು",
        "ai_confidence": "AI ವಿಶ್ವಾಸ",
        "system_status": "ಸಿಸ್ಟಮ್ ಸ್ಥಿತಿ",
        "operational": "ಕಾರ್ಯನಿರ್ವಾಹಕ",
        "title": "ಬಿಕ್ಕಟ್ಟು ಮತ್ತು ಪೂರೈಕೆ ಆಪ್ಟಿಮೈಸೇಶನ್"
      },
      "common": {
        "search": "ಜಾಗತಿಕ ಡೇಟಾವನ್ನು ಹುಡುಕಿ...",
        "details": "ವಿವರಗಳು",
        "actions": "ಕ್ರಮಗಳು",
        "status": "ಸ್ಥಿತಿ",
        "resolve": "ಪರಿಹರಿಸಿ",
        "confirm": "ದೃಢೀಕರಿಸಿ",
        "cancel": "ರದ್ದುಮಾಡಿ",
        "all": "ಎಲ್ಲಾ",
        "active": "ಸಕ್ರಿಯ",
        "resolved": "ಪರಿಹರಿಸಲಾಗಿದೆ",
        "search_zones": "ವಲಯಗಳನ್ನು ಹುಡುಕಿ...",
        "manual_trigger": "ಮ್ಯಾನುಯಲ್ ಎಮರ್ಜೆನ್ಸಿ ಟ್ರಿಗ್ಗರ್",
        "view_logs": "ಲಾಗ್‌ಗಳನ್ನು ನೋಡಿ",
        "previous": "ಹಿಂದಿನ",
        "next": "ಮುಂದಿನ",
        "days": "ದಿನಗಳು",
        "days_short": {
          "mon": "ಸೋಮ",
          "tue": "ಮಂಗಳ",
          "wed": "ಬುಧ",
          "thu": "ಗುರು",
          "fri": "ಶುಕ್ರ",
          "sat": "ಶನಿ",
          "sun": "ಭಾನು"
        },
        "minutes_ago": "{{count}} ನಿಮಿಷಗಳ ಹಿಂದೆ",
        "seconds_ago": "{{count}} ಸೆಕೆಂಡ್‌ಗಳ ಹಿಂದೆ",
        "stable": "ಸ್ಥಿರ",
        "percent": "ಶೇಕಡಾ",
        "info": "ಮಾಹಿತಿ",
        "warn": "ಎಚ್ಚರಿಕೆ",
        "crit": "ನಿರ್ಣಾಯಕ",
        "sender_ops": "ಕಮಾಂಡ್-ಆಪ್ಸ್",
        "low": "ಕಡಿಮೆ",
        "medium": "ಮಧ್ಯಮ",
        "high": "ಹೆಚ್ಚು",
        "critical": "ನಿರ್ಣಾಯಕ"
      },
      "hospitality": {
        "live_incidents": "ಲೈವ್ ಘಟನೆಗಳು",
        "tactical_overlay": "ಸಂವಾದಾತ್ಮಕ ಯುದ್ಧತಂತ್ರದ ಓವರ್ಲೇ",
        "units_online": "ಘಟಕಗಳು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿವೆ",
        "situational_overview": "ಪರಿಸ್ಥಿತಿಯ ಅವಲೋಕನ",
        "emergency_dial": "ತುರ್ತು ಡಯಲ್",
        "issue_command": "ಕಮಾಂಡ್ ನೀಡಿ...",
        "broadcast": "ಘಟಕವನ್ನು ಪ್ರಸಾರ ಮಾಡಿ",
        "mark_resolved": "Mark as Resolved",
        "response_management": "ಪ್ರತಿಕ್ರಿಯೆ ನಿರ್ವಹಣೆ",
        "ai_advisor": "AI ನ್ಯೂರಲ್ ಸಲಹೆಗಾರ",
        "triage_instructions": "ಟ್ರೈಯೇಜ್ ಸೂಚನೆಗಳು",
        "threat_index": "ಬೆದರಿಕೆ ಸೂಚ್ಯಂಕ",
        "deploy": "ನಿಯೋಜಿಸಿ",
        "resolution_notes": "ಘಟನೆ ಪರಿಹಾರ ಟಿಪ್ಪಣಿಗಳು",
        "resolving": "ಪರಿಹರಿಸಲಾಗುತ್ತಿದೆ",
        "action_summary": "ಕ್ರಮದ ಸಾರಾಂಶ ಮತ್ತು ಟಿಪ್ಪಣಿಗಳು",
        "resolution_placeholder": "ಸುರಕ್ಷತೆಯನ್ನು ಮರುಸ್ಥಾಪಿಸಲು ತೆಗೆದುಕೊಂಡ ಕ್ರಮಗಳನ್ನು ವಿವರಿಸಿ...",
        "alert": "ಎಚ್ಚರಿಕೆ",
        "unit_status": "ಘಟಕ ಸ್ಥಿತಿ",
        "transit_to": "ಗೆ ತೆರಳುತ್ತಿದೆ",
        "deployment_active": "ನಿಯೋಜನೆ ಸಕ್ರಿಯವಾಗಿದೆ",
        "tactical_line": "ಸುರಕ್ಷಿತ ಯುದ್ಧತಂತ್ರದ ಸಾಲು",
        "no_comms": "ಯಾವುದೇ ಸಕ್ರಿಯ ಸಂವಹನಗಳಿಲ್ಲ",
        "nodes": {
          "ballroom": "ಗ್ರ್ಯಾಂಡ್ ಬಾಲ್ ರೂಂ",
          "poolside": "ಪೂಲ್ ಸೈಡ್",
          "lobby": "ಮುಖ್ಯ ಲಾಬಿ",
          "north_wing": "ಉತ್ತರ ವಿಭಾಗ",
          "south_wing": "ದಕ್ಷಿಣ ವಿಭಾಗ"
        },
        "responders": {
          "security": "ಭದ್ರತೆ",
          "medical": "ವೈದ್ಯಕೀಯ",
          "fire": "ಅಗ್ನಿಶಾಮಕ"
        }
      },
      "dashboard": {
        "overview": "ಸಿಸ್ಟಮ್ ಅವಲೋಕನ",
        "real_time_status": "ಹಾಸ್ಪಿಟಾಲಿಟಿ ನೋಡ್‌ಗಳು ಮತ್ತು ಜಾಗತಿಕ ಪೂರೈಕೆ ಸರಪಳಿಗಳ ನೈಜ-ಸಮಯದ ಸ್ಥಿತಿ.",
        "last_sync": "ಕೊನೆಯ ಸಿಂಕ್: {{time}} ಹಿಂದೆ",
        "metrics": {
          "hospitality_safety": "ಹಾಸ್ಪಿಟಾಲಿಟಿ ಸುರಕ್ಷತೆ",
          "logistics_efficiency": "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ದಕ್ಷತೆ",
          "active_incidents": "ಸಕ್ರಿಯ ಘಟನೆಗಳು",
          "ai_confidence": "AI ವಿಶ್ವಾಸ",
          "vs_last_24h": "ಕಳೆದ 24 ಗಂಟೆಗಳಿಗಿಂತ"
        },
        "charts": {
          "coordination": "ಕ್ರಾಸ್-ನೆಟ್‌ವರ್ಕ್ ಸಮನ್ವಯ",
          "logistics_flow": "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಫ್ಲೋ",
          "crisis_intensity": "ಬಿಕ್ಕಟ್ಟಿನ ತೀವ್ರತೆ",
          "risk_distribution": "ಪ್ರಾದೇಶಿಕ ಅಪಾಯದ ವಿತರಣೆ",
          "view_risk_map": "ಅಪಾಯದ ನಕ್ಷೆಯನ್ನು ವೀಕ್ಷಿಸಿ"
        },
        "ai_triage": {
          "title": "ಲೈವ್ AI ಟ್ರೈಯೇಜ್ ಚಟುವಟಿಕೆ",
          "logs": {
            "log1": {
              "action": "ಸ್ವಯಂ-ಮರುಮಾರ್ಗ SHP-9020",
              "details": "ದಟ್ಟಣೆಯಿಂದಾಗಿ ಶಾಂಘೈ ಬಂದರನ್ನು ತಪ್ಪಿಸಲಾಗಿದೆ"
            },
            "log2": {
              "action": "ಬಿಕ್ಕಟ್ಟಿನ ಅಧಿಸೂಚನೆ: H-ಬಾಲಿ",
              "details": "ವಲಯ B ಗಾಗಿ ಸ್ಥಳಾಂತರಿಸುವ ಪ್ರೋಟೋಕಾಲ್ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ"
            },
            "log3": {
              "action": "ಅಸಂಗತತೆ ಪತ್ತೆ: ನೋಡ್ 04",
              "details": "ಕೋಲ್ಡ್-ಚೈನ್ ಸಂಗ್ರಹಣೆಯಲ್ಲಿ ಸಂವೇದಕ ವ್ಯತ್ಯಾಸ"
            }
          }
        },
        "global_status": {
          "title": "ಜಾಗತಿಕ ಸ್ಥಿತಿ",
          "interactive_node": "ಸಂವಾದಾತ್ಮಕ ನೋಡ್ ಓವರ್ಲೇ"
        }
      },
      "logistics": {
        "title": "ಜಾಗತಿಕ ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಹಬ್",
        "active_vessels": "{{count}} ಸಕ್ರಿಯ ಹಡಗುಗಳಿಗೆ ಸ್ವಾಯತ್ತ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಅಪಾಯ ತಗ್ಗಿಸುವಿಕೆ.",
        "search_placeholder": "ಟ್ರ್ಯಾಕಿಂಗ್ ಐಡಿ ಹುಡುಕಿ...",
        "alerts": {
          "critical": "ನಿರ್ಣಾಯಕ ಎಚ್ಚರಿಕೆಗಳು",
          "new_count": "{{count}} ಹೊಸ",
          "review_reroute": "ಮರುಮಾರ್ಗದ ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ"
        },
        "stats": {
          "transit_accuracy": "ಟ್ರಾನ್ಸಿಟ್ ನಿಖರತೆ",
          "trend": "+1.2% ಟ್ರೆಂಡ್",
          "avg_lead_time": "ಸರಾಸರಿ ಲೀಡ್ ಸಮಯ",
          "risk_exposure": "ಅಪಾಯದ ಮಾನ್ಯತೆ",
          "initiate_prediction": "ಮುನ್ಸೂಚನೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ"
        },
        "table": {
          "active_shipments": "ಸಕ್ರಿಯ ಸಾಗಣೆಗಳು",
          "tracking_id": "ಟ್ರ್ಯಾಕಿಂಗ್ ಐಡಿ",
          "route_info": "ಮಾರ್ಗದ ಮಾಹಿತಿ",
          "status": "ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ",
          "carrier": "ವಾಹಕ",
          "eta": "ETA",
          "threat": "ಬೆದರಿಕೆ",
          "details": "ವಿವರಗಳು"
        },
        "predictions": {
          "congestion": "ಬಂದರು ದಟ್ಟಣೆಯ ಮುನ್ಸೂಚನೆ",
          "rerouting": "ಸ್ವಾಯತ್ತ ಮರುಮಾರ್ಗದ ಎಂಜಿನ್",
          "rerouting_desc": "AI ಏಜೆಂಟ್ SHP-9902 ಮಾರ್ಗದ ಅಡಚಣೆಯನ್ನು ಗುರುತಿಸುತ್ತದೆ. ಸುಬಿಕ್ ಬೇ ಮೂಲಕ ಶಿಫಾರಸು ಮಾಡಿದ ಮರುಮಾರ್ಗವು ವಿತರಣಾ ವಿಶ್ವಾಸವನ್ನು 42% ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          "approve": "ಅನುಮೋದಿಸಿ",
          "simulate": "ಅನುಕರಿಸಿ"
        }
      },
      "ai": {
        "title": "AI ನ್ಯೂರಲ್ ಕಮಾಂಡ್",
        "core_model": "ಕೋರ್ ಮಾಡೆಲ್: ಜೆಮಿನಿ 3.1 ಪ್ರೊ ಇಂಟಿಗ್ರೇಟೆಡ್",
        "latency": "ಮಾಡೆಲ್ ಲೇಟೆನ್ಸಿ",
        "inference": "ಅನುಮಾನ/ಸೆಕೆಂಡ್",
        "graph": {
          "title": "ನ್ಯೂರಲ್ ಸ್ಟ್ರಾಟಜಿ ಗ್ರಾಫ್",
          "expand": "ವಿಸ್ತರಿಸಿ",
          "sync": "ಸಿಂಕ್ ಮಾಡಿ",
          "legend": {
            "active": "ಸಕ್ರಿಯ",
            "critical": "ನಿರ್ಣಾಯಕ"
          }
        },
        "processors": {
          "title": "ಸಬ್-ಏಜೆಂಟ್ ಪ್ರೊಸೆಸರ್‌ಗಳು"
        },
        "matrix": {
          "title": "ಕಾನ್ಫಿಡೆನ್ಸ್ ಮ್ಯಾಟ್ರಿಕ್ಸ್",
          "desc": "ಎಲ್ಲಾ ನೋಡ್‌ಗಳಲ್ಲಿನ ನೈಜ-ಸಮಯದ ಅನುಮಾನದ ನಿಖರತೆಯ ರೇಟಿಂಗ್."
        },
        "stream": {
          "title": "ರಾ ಇಂಟೆಲಿಜೆನ್ಸ್ ಸ್ಟ್ರೀಮ್",
          "export": "ರಫ್ತು .LOG"
        }
      },
      "analytics": {
        "title": "ಟೈಮ್‌ಲೈನ್ ಮತ್ತು ಕಾರ್ಯಕ್ಷಮತೆ",
        "desc": "ಸಿಸ್ಟಮ್ ಈವೆಂಟ್‌ಗಳು ಮತ್ತು ಸಮನ್ವಯ ನಿಖರತೆಯ ವಿವರವಾದ ಐತಿಹಾಸಿಕ ವಿಶ್ಲೇಷಣೆ.",
        "export": "ವರದಿ ರಫ್ತು ಮಾಡಿ",
        "filter": "ಫಿಲ್ಟರ್",
        "efficiency": "ಸಮನ್ವಯ ದಕ್ಷತೆಯ ಹರಿವು",
        "insight": {
          "title": "ದಕ್ಷತೆಯ ಒಳನೋಟ",
          "desc": "ಉತ್ತರ ಅಮೆರಿಕಾ ಮತ್ತು APAC ನೋಡ್‌ಗಳಲ್ಲಿನ ಸಿಂಕ್ರೊನೈಸ್ ಮಾಡಿದ ವೈಪರೀತ್ಯಗಳಿಂದಾಗಿ ಬುಧವಾರದಂದು ಕಾರ್ಯಕ್ಷಮತೆಯಲ್ಲಿ ಕುಸಿತ ಕಂಡುಬಂದಿದೆ. AI ಸ್ವಯಂ-ಚಿಕಿತ್ಸೆಯು 84% ರಷ್ಟು ಸಂಭಾವ್ಯ ಅಲಭ್ಯತೆಯನ್ನು ತಗ್ಗಿಸಿದೆ."
        },
        "weighting": "ತೀವ್ರತೆಯ ತೂಕ",
        "log": "ಇಂಟೆಲಿಜೆನ್ಸ್ ಲಾಗ್ ಟೈಮ್‌ಲೈನ್",
        "live_monitoring": "ಲೈವ್ ಮಾನಿಟರಿಂಗ್ ಸಕ್ರಿಯ",
        "thresholds": {
          "critical": "ನಿರ್ಣಾಯಕ ಮಿತಿ",
          "high": "ಹೆಚ್ಚಿನ ಆದ್ಯತೆ",
          "standard": "ಪ್ರಮಾಣಿತ ಸಿಂಕ್"
        },
        "strategy": {
          "title": "ತ್ರೈಮಾಸಿಕ ತಂತ್ರ",
          "report": "ಡೆಲ್ಟಾ ವರದಿ Q1.26"
        },
        "logs": {
          "log1": {
            "type": "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಆಪ್ಟ್",
            "title": "ಮಾರ್ಗ ಬದಲಾವಣೆ: SHP-4451",
            "msg": "AI ಉತ್ತರ ಸಮುದ್ರದಲ್ಲಿ ಚಂಡಮಾರುತವನ್ನು ಪತ್ತೆ ಮಾಡಿದೆ. ಹಡಗನ್ನು ಮರುಮಾರ್ಗ ಮಾಡಲಾಗಿದೆ. ETA ಪ್ರಭಾವ: +4ಗಂ."
          },
          "log2": {
            "type": "ಪ್ರತಿಕ್ರಿಯೆ ಪ್ರೋಟೋಕಾಲ್",
            "title": "ಸಂವೇದಕ ಸ್ಪಷ್ಟವಾಗಿದೆ: NYC-HUB",
            "msg": "ಬಾಲ್ ರೂಂ ಸಂವೇದಕ ಸ್ಪಷ್ಟವಾಗಿದೆ. ನಿರ್ವಹಣೆಯು ಸುಳ್ಳು ಸಕಾರಾತ್ಮಕತೆಯನ್ನು ದೃಢಪಡಿಸಿದೆ."
          },
          "log3": {
            "type": "ಕೋರ್ ಸಿಂಕ್",
            "title": "ಜಾಗತಿಕ ನೋಡ್ ಪ್ರಸರಣ",
            "msg": "EMEA ಪ್ರದೇಶದಲ್ಲಿ 2,400 ಸಂವೇದಕಗಳಲ್ಲಿ ಸ್ಥಿತಿ ನವೀಕರಣಗಳ ಸಮನ್ವಯ."
          },
          "log4": {
            "type": "ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆ",
            "title": "ಅಸಂಗತತೆ: ದುಬೈ ರೆಸಾರ್ಟ್",
            "msg": "ಹಲವಾರು ಗ್ಯಾಸ್ಟ್ರೋ-ಕರುಳಿನ ತೊಂದರೆಯ ವರದಿಗಳು. AI ವೈದ್ಯಕೀಯ ಟ್ರೈಯೇಜ್ ಅನ್ನು ಸೂಚಿಸುತ್ತದೆ."
          }
        }
      },
      "ai_command": {
        "nodes": {
          "route_alpha": "ಮಾರ್ಗ ಆಲ್ಫಾ",
          "delta_4": "ನೋಡ್ ಡೆಲ್ಟಾ-4",
          "anomaly_sig": "ಅಸಂಗತ ಸಿಗ್",
          "sync_cluster": "ಸಿಂಕ್ ಕ್ಲಸ್ಟರ್",
          "logistics_l9": "ಲಾಜಿಸ್ಟಿಕ್ಸ್ L-9"
        },
        "agents": {
          "triage_core": "ಟ್ರೈಯೇಜ್-ಕೋರ್",
          "predict_v3": "ಪ್ರೆಡಿಕ್ಟ್-V3",
          "sentry_a1": "ಸೆಂಟ್ರಿ-A1",
          "auth_bot": "ಆಥ್-ಬಾಟ್"
        },
        "tasks": {
          "validation": "ಎಚ್ಚರಿಕೆ ಮೌಲ್ಯೀಕರಣ",
          "simulation": "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಸಿಮ್ಯುಲೇಶನ್",
          "monitoring": "ಆರೋಗ್ಯ ಮಾನಿಟರ್",
          "identity": "ಗುರುತಿನ ಪರಿಶೀಲನೆ"
        },
        "status": {
          "active": "ಸಕ್ರಿಯ",
          "processing": "ಸಂಸ್ಕರಣೆ",
          "standby": "ಸ್ಟ್ಯಾಂಡ್‌ಬೈ"
        }
      },
      "data": {
        "regions": {
          "asia_pacific": "ಏಷ್ಯಾ ಪೆಸಿಫಿಕ್",
          "north_america": "ಉತ್ತರ ಅಮೇರಿಕಾ",
          "europe": "ಯುರೋಪ್",
          "middle_east": "ಮಧ್ಯಪ್ರಾಚ್ಯ"
        },
        "status": {
          "in-transit": "ಟ್ರಾನ್ಸಿಟ್‌ನಲ್ಲಿದೆ",
          "delayed": "ವಿಳಂಬವಾಗಿದೆ",
          "delivered": "ತಲುಪಿಸಲಾಗಿದೆ",
          "active": "ಸಕ್ರಿಯ",
          "resolved": "ಪರಿಹರಿಸಲಾಗಿದೆ",
          "success": "ಯಶಸ್ಸು",
          "idle": "ನಿಷ್ಕ್ರಿಯ",
          "stable": "ಸ್ಥಿರ",
          "extreme": "ವಿಪರೀತ",
          "moderate": "ಮಧ್ಯಮ",
          "high": "ಹೆಚ್ಚು",
          "processing": "ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ",
          "standby": "ಸಿದ್ಧ ಸ್ಥಿತಿ"
        },
        "ports": {
          "singapore": "ಸಿಂಗಾಪುರ್ ಬಂದರು",
          "rotterdam": "ರೋಟರ್‌ಡ್ಯಾಮ್ ಗೇಟ್‌ವೇ",
          "los_angeles": "ಲಾಸ್ ಏಂಜಲೀಸ್ ಟರ್ಮಿನಲ್"
        },
        "incident_types": {
          "fire_alarm": "ಫೈರ್ ಅಲಾರಂ ಟ್ರಿಗ್ಗರ್",
          "medical": "ವೈದ್ಯಕೀಯ ತುರ್ತು",
          "security": "ಭದ್ರತಾ ಉಲ್ಲಂಘನೆ",
          "system": "ನೆಟ್‌ವರ್ಕ್ ಅಸಂಗತತೆ",
          "weather": "ಹವಾಮಾನ ಅಡಚಣೆ"
        },
        "severity": {
          "low": "ಕಡಿಮೆ",
          "medium": "ಮಧ್ಯಮ",
          "high": "ಹೆಚ್ಚು",
          "critical": "ನಿರ್ಣಾಯಕ"
        },
        "cities": {
          "singapore": "ಸಿಂಗಾಪುರ್ ಬಂದರು",
          "shanghai": "ಶಾಂಘೈ, ಚೀನಾ",
          "dubai": "ದುಬೈ, ಯುಎಇ",
          "rotterdam": "ರೊಟರ್ಡ್ಯಾಮ್, ಎನ್ಎಲ್",
          "los_angeles": "ಲಾಸ್ ಏಂಜಲೀಸ್, ಯುಎಸ್",
          "london": "ಲಂಡನ್, ಯುಕೆ"
        },
        "locations": {
            "north_wing_floor_4": "ಉತ್ತರ ವಿಭಾಗ, ಮಹಡಿ 4",
            "poolside": "ಪೂಲ್ ಪ್ರದೇಶ"
        },
        "messages": {
            "smoke_detected": "ವಿದ್ಯುತ್ ಕೋಣೆಯಲ್ಲಿ ಹೊಗೆ ಪತ್ತೆಯಾಗಿದೆ. ಸ್ವಯಂಚಾಲಿತ ಅಗ್ನಿ ಬಾಗಿಲುಗಳು ಕಾರ್ಯಪ್ರವೃತ್ತವಾಗಿವೆ.",
            "heatstroke": "ಅತಿಥಿಯಲ್ಲಿ ಹೀಟ್‌ಸ್ಟ್ರೋಕ್ ಲಕ್ಷಣಗಳು ಕಂಡುಬರುತ್ತಿವೆ. ಇಎಂಎಸ್ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ.",
            "typhoon": "ದಕ್ಷಿಣ ಚೀನಾ ಸಮುದ್ರದಲ್ಲಿ ಚಂಡಮಾರುತದ ರಚನೆ; ಮರುಮಾರ್ಗ ಅಗತ್ಯವಿದೆ."
        }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
