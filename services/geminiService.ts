
import { GoogleGenAI } from "@google/genai";
import { PosterConfig, GeneratedPoster } from "../types";
import { DIMENSION_MAP } from "../constants";

export const generatePosters = async (
  config: PosterConfig,
  images: string[]
): Promise<GeneratedPoster[]> => {
  // Always create a new instance to use the latest API key as per instructions
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const selectedModel = config.isPro ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
  
  // Construct detailed prompt based on Vietnamese context
  const basePrompt = `
    Create a professional ${config.style} for an event titled "${config.title}".
    Artist/Host: ${config.artist}
    Time: ${config.time}
    Location: ${config.location}
    Slogan: ${config.slogan}
    Theme: Year of the ${config.zodiac} (Vietnamese Zodiac).
    Main Color: ${config.primaryColor}.
    Decorations: ${config.decorations.join(', ')}.
    Style specifics: High-quality graphic design, vibrant colors, balanced composition.
    
    CRITICAL INSTRUCTION FOR VIETNAMESE TYPOGRAPHY:
    Render all text (Title: "${config.title}", Artist: "${config.artist}", Time: "${config.time}", Location: "${config.location}", Slogan: "${config.slogan}") 
    with perfectly accurate Vietnamese diacritics and professional, readable fonts. Ensure no character corruption.
    
    If multiple photos are provided, merge them naturally or pick the best one to place at the center of the poster. 
    Ensure face synchronization, consistent skin tone, and studio lighting if photos are present.
    Output a professional poster for ${config.dimension}.
  `;

  const variationFocus = [
    "Focus on elegant typography and traditional elements.",
    "Focus on cinematic lighting and a modern layout.",
    "Focus on energetic decorations and high contrast.",
    "Focus on a clean, artistic and minimalist approach."
  ];

  const imageParts = images.map(img => ({
    inlineData: {
      data: img.split(',')[1],
      mimeType: "image/png"
    }
  }));

  const promises = variationFocus.map(async (focus, index) => {
    try {
      const response = await ai.models.generateContent({
        model: selectedModel,
        contents: {
          parts: [
            ...imageParts,
            { text: `${basePrompt} ${focus}` }
          ]
        },
        config: {
          imageConfig: {
            aspectRatio: DIMENSION_MAP[config.dimension] as any || "1:1",
            // Upgrade quality if Pro is selected
            imageSize: config.isPro ? "2K" : "1K"
          },
          // Pro model supports Google Search for better context if needed
          ...(config.isPro ? { tools: [{ googleSearch: {} }] } : {})
        }
      });

      let imageUrl = "";
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            imageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (imageUrl) {
        return {
          id: `poster-${Date.now()}-${index}`,
          url: imageUrl,
          prompt: focus
        };
      }
      return null;
    } catch (error) {
      console.error("Error generating variation:", error);
      throw error; // Re-throw to handle in App.tsx
    }
  });

  const posters = await Promise.all(promises);
  return posters.filter((p): p is GeneratedPoster => p !== null);
};
