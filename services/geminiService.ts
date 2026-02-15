import { GoogleGenAI, Type } from "@google/genai";
import { WordData } from '../types.ts';

// Fallback data in case of API failure or missing key
const FALLBACK_WORD: WordData = {
    word: "Petrichor",
    pronunciation: "/ˈpeˌtrīkôr/",
    definition: "A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather.",
    example: "The air was filled with the distinct, earthy scent of petrichor as the storm broke.",
    origin: "Coined by British scientists in 1964 from Greek petra 'stone' + ichōr 'ethereal fluid'."
};

export const fetchDailyWord = async (): Promise<WordData> => {
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
        console.warn("API_KEY not found in environment variables. Using fallback data.");
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        return FALLBACK_WORD;
    }

    try {
        const ai = new GoogleGenAI({ apiKey });
        
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: "Generate a sophisticated, rare, or beautiful English word suitable for an elite vocabulary app. The word should be one that an educated person might appreciate learning to refine their prose. Include IPA pronunciation, a concise but precise definition, a short literary example sentence, and a brief etymological origin.",
            config: {
                systemInstruction: "You are a lexicographer for a premium vocabulary application. Your output must be strictly valid JSON.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        word: { type: Type.STRING },
                        pronunciation: { type: Type.STRING },
                        definition: { type: Type.STRING },
                        example: { type: Type.STRING },
                        origin: { type: Type.STRING }
                    },
                    required: ["word", "pronunciation", "definition", "example", "origin"]
                }
            }
        });
        
        if (response.text) {
             return JSON.parse(response.text) as WordData;
        }
        
        throw new Error("No text returned from Gemini API");

    } catch (error) {
        console.error("Failed to fetch word from Gemini:", error);
        return FALLBACK_WORD;
    }
};