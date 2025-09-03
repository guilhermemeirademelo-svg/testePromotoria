
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import { fewShotExamples } from './fewShotExamples';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Format the few-shot examples for the Gemini API
const formattedExamples = fewShotExamples.flatMap(ex => [
    { role: 'user', parts: [{ text: ex.input }] },
    { role: 'model', parts: [{ text: ex.output }] }
]);

export const getAIAssistance = async (prompt: string): Promise<string> => {
  try {
    // Combine the formatted examples with the current user prompt
    const contents = [...formattedExamples, { role: 'user', parts: [{ text: prompt }] }];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2, // Lower temperature for more consistent, deterministic responses
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get response from AI service.");
  }
};