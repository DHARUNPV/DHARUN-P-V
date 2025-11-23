import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPurchasePrediction = async (
  age: number,
  salary: number,
  medianSalary: number,
  minSalary: number
): Promise<PredictionResult> => {
  
  const prompt = `
    You are an expert Machine Learning model (Random Forest Classifier) trained on Bank Insurance data.
    
    Task: Predict if a customer will purchase insurance.
    
    Context Data:
    - Dataset Median Salary: ${medianSalary}
    - Dataset Min Salary: ${minSalary}
    
    Input Customer:
    - Age: ${age}
    - Estimated Salary: ${salary}
    
    Rules:
    - Generally, older customers (40+) with higher salaries (>80k) are more likely to purchase.
    - Young customers (<25) rarely purchase unless very wealthy.
    - Provide a purchase probability (0-100%).
    - Provide a concise explanation (max 2 sentences).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            probability: { type: Type.NUMBER, description: "Probability percentage (0-100)" },
            prediction: { type: Type.STRING, description: "'Yes' or 'No'" },
            explanation: { type: Type.STRING, description: "Reason for the prediction" }
          },
          required: ["probability", "prediction", "explanation"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as PredictionResult;
  } catch (error) {
    console.error("Gemini Prediction Error:", error);
    return {
      probability: 0,
      prediction: "No",
      explanation: "Failed to generate prediction. Please check API Key."
    };
  }
};

export const getProjectInsights = async (): Promise<string> => {
  const prompt = `
    You are a Senior Data Scientist presenting a final report on an Insurance Purchase Classification project.
    
    Provide a concise analysis in Markdown format covering:
    1. **Hypothesis Validation**: Briefly discuss if "Younger people with high salary" are likely to buy vs "Older people".
    2. **Lessons Learned**: 2 key takeaways from the data pipeline (e.g., handling missing data, feature scaling).
    3. **Real-life Applications**: 2 other industries where this logic applies.
    
    Keep it professional, insightful, and formatted for a web dashboard. Max 300 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Analysis unavailable.";
  } catch (error) {
    return "Failed to load insights.";
  }
};