import { GoogleGenAI } from "@google/genai";
import { Incident, Shipment, Severity } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const aiService = {
  async analyzeCrisisTriage(incident: Incident, lang: string = 'en'): Promise<{
    urgencyScore: number;
    recommendedActions: string[];
    broadcastMessage: string;
  }> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze this hospitality incident:
        Type: ${incident.type}
        Severity: ${incident.severity}
        Location: ${incident.location}
        Description: ${incident.description}
        
        Provide response in JSON format. IMPORTANT: Translate the "recommendedActions" and "broadcastMessage" into the language code: ${lang}.
        {
          "urgencyScore": number (0-100),
          "recommendedActions": string[],
          "broadcastMessage": string
        }`,
        config: {
          systemInstruction: "You are an AI Crisis Response Engine for the hospitality sector. Analyze the incident and provide priority triage instructions.",
          responseMimeType: "application/json"
        }
      });
      
      const text = response.text || "{}";
      return JSON.parse(text);
    } catch (error) {
      console.error("AI Analysis failed:", error);
      return {
        urgencyScore: 50,
        recommendedActions: ["Follow standard emergency protocols", "Notify local authorities"],
        broadcastMessage: `INCIDENT UPDATE: ${incident.type} reported in ${incident.location}. Please remain calm.`
      };
    }
  },

  async predictLogisticsRisk(shipment: Shipment, lang: string = 'en'): Promise<{
    riskRating: Severity;
    rerouteSuggestion: string | null;
    impactAnalysis: string;
  }> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Evaluate shipment ${shipment.id} from ${shipment.origin} to ${shipment.destination}.
        Status: ${shipment.status}
        Carrier: ${shipment.carrier}
        Current Risk: ${shipment.riskScore}
        
        Predict potential disruptions (weather, port congestion) and suggest rerouting.
        
        Provide response in JSON format. IMPORTANT: Translate the "rerouteSuggestion" and "impactAnalysis" into the language code: ${lang}.
        {
          "riskRating": "low" | "medium" | "high" | "critical",
          "rerouteSuggestion": string | null,
          "impactAnalysis": string
        }`,
        config: {
          systemInstruction: "You are a Supply Chain Optimization AI. Predict risks and suggest self-healing logistics actions.",
          responseMimeType: "application/json"
        }
      });
      
      const text = response.text || "{}";
      return JSON.parse(text);
    } catch (error) {
       console.error("AI Logistics Prediction failed:", error);
       return {
         riskRating: shipment.riskScore > 70 ? 'high' : 'medium',
         rerouteSuggestion: null,
         impactAnalysis: "Maintaining current course. Monitoring local weather patterns."
       };
    }
  }
};
