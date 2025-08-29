
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

// Assume process.env.API_KEY is available in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined in environment variables");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

type ImageData = {
  base64: string;
  mimeType: string;
};

export const generateTryOnImage = async (
  personImage: ImageData,
  clothingImage: ImageData
): Promise<string | null> => {
  const model = 'gemini-2.5-flash-image-preview';

  const prompt = `
    Based on the two images provided, create a new photorealistic image.
    The first image contains a person. The second image contains an item of clothing.
    Your task is to show the person from the first image wearing the clothing item from the second image.
    Preserve the person's pose, expression, and the background from the first image as closely as possible.
    The final image should look natural and realistic.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: personImage.base64,
              mimeType: personImage.mimeType,
            },
          },
          {
            inlineData: {
              data: clothingImage.base64,
              mimeType: clothingImage.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });
    
    // Iterate through the parts to find the generated image data
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
        return part.inlineData.data;
      }
    }
    
    // If no image part is found
    return null;

  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    throw new Error("Failed to generate image. Please check your inputs and API key.");
  }
};
