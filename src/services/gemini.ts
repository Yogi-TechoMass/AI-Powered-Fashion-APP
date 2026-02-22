import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface StyleRecommendation {
  analysis: string;
  recommendations: {
    outfitName: string;
    description: string;
    items: {
      name: string;
      searchQuery: string;
    }[];
    stylingTips: string;
  }[];
  trendInsights: string;
  colorPalette: string[];
}

export async function getFashionRecommendations(
  preferences: { occasion: string; style: string; season: string; notes: string },
  imageBase64?: string,
  mimeType?: string,
): Promise<StyleRecommendation> {
  const prompt = `You are an expert fashion stylist. ${
    imageBase64
      ? "Analyze the provided image of a clothing item and the user's preferences."
      : "Based on the user's preferences, suggest some outfits."
  }
Preferences:
- Occasion: ${preferences.occasion || "Any"}
- Style: ${preferences.style || "Any"}
- Season: ${preferences.season || "Any"}
- Additional notes: ${preferences.notes || "None"}

Provide personalized fashion recommendations ${
    imageBase64 ? "incorporating the uploaded item" : ""
  }.`;

  const parts: any[] = [];
  if (imageBase64 && mimeType) {
    parts.push({
      inlineData: {
        data: imageBase64,
        mimeType: mimeType,
      },
    });
  }
  parts.push({ text: prompt });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          analysis: {
            type: Type.STRING,
            description: "Brief analysis of the uploaded item (color, fabric, style). If no image, analyze the preferences.",
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                outfitName: { type: Type.STRING },
                description: {
                  type: Type.STRING,
                  description: "Description of the complete outfit.",
                },
                items: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING, description: "Name of the item" },
                      searchQuery: { type: Type.STRING, description: "Optimized e-commerce search query for this item (e.g., 'men navy blue slim fit chinos')" }
                    },
                    required: ["name", "searchQuery"]
                  },
                  description: "List of items in the outfit.",
                },
                stylingTips: { type: Type.STRING },
              },
              required: ["outfitName", "description", "items", "stylingTips"],
            },
          },
          trendInsights: {
            type: Type.STRING,
            description: "Current fashion trends relevant to this item or style.",
          },
          colorPalette: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3-5 hex color codes that complement the item/style.",
          },
        },
        required: ["analysis", "recommendations", "trendInsights", "colorPalette"],
      },
    },
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(response.text) as StyleRecommendation;
}
