
import { GoogleGenAI, Type } from "@google/genai";
import { EnergyAsset, NetworkStats } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getEnergyInsights = async (assets: EnergyAsset[], stats: NetworkStats) => {
  try {
    const prompt = `
      Analyze the current status of the Electrium Karmic Winds energy network:
      - Active Mobile Micro-Power Plants: ${stats.activeNodes}
      - Total Energy Recovered: ${stats.totalRecovered} kWh
      - Carbon Reduction: ${stats.carbonReduced} kg
      
      Current high-capacity assets:
      ${assets.slice(0, 3).map(a => `${a.name}: ${a.surplusAvailable}kWh available at ${a.pricePerKWh} credits`).join('\n')}

      Provide a concise summary of the network health, market trends, and one specific "Karmic Optimization" recommendation for fleet managers.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 300,
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return "Error: Unable to analyze network at this time. Please check connectivity.";
  }
};
