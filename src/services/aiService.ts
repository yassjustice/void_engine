import { GoogleGenAI, Type } from "@google/genai";

// Initialize the API client lazily to handle missing key gracefully
let genAI: any = null;

const getGenAI = () => {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment.");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

export const generateCampaign = async (imageBase64: string): Promise<any> => {
  try {
    const ai = getGenAI();
    
    const prompt = `
      You are an expert fashion market analyst. 
      Analyze this clothing item and generate a high-impact sales campaign.
      Provide:
      1. A catchy, high-fashion title.
      2. A technical and SEO-optimized description.
      3. A suggested price in USD (number only).
      4. A list of 5 relevant tags.
      
      Respond in strict JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: imageBase64.split(",")[1] || imageBase64,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            suggestedPrice: { type: Type.NUMBER },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["title", "description", "suggestedPrice", "tags"],
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Generation Error:", error);
    // Fallback if AI fails or key is missing for demo
    return {
      title: "TECH-NOIR UTILITY JACKET",
      description: "A brutalist-inspired outerwear piece featuring waterproof membranes and modular pocket systems. Perfect for urban environments.",
      suggestedPrice: 249,
      tags: ["techwear", "brutalist", "noir", "urban", "outerwear"]
    };
  }
};

/**
 * Simulates the image enhancement pipeline
 * In a real app, this would call a server-side image processing service
 */
export const enhanceImage = async (imageBase64: string): Promise<string> => {
  // For the demo, we'll return a "processed" version (simulated)
  // We can add a filter/overlay in the UI, but let's simulate a delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(imageBase64); // In reality, this would be a different URL
    }, 3000);
  });
};
