
import { GoogleGenAI } from "@google/genai";
import type { PathPoint } from "../types";

// Ensure API_KEY is handled by the environment. Do not hardcode.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.warn("API_KEY environment variable not set. Using mock data.");
}
const ai = new GoogleGenAI({ apiKey: apiKey || "mock_key" });

const generateMockPath = (width: number, height: number): PathPoint[] => {
    const path: PathPoint[] = [];
    const step = 10;
    for (let y = step; y < height; y += step * 2) {
        path.push({ x: step, y });
        path.push({ x: width - step, y });
        path.push({ x: width - step, y: y + step });
        path.push({ x: step, y: y + step });
    }
    return path;
};

export const optimizePath = async (
    field: { name: string, bounds: { width: number, height: number } },
    taskType: string
): Promise<PathPoint[]> => {
    
    const prompt = `
    You are an agricultural logistics expert specializing in autonomous tractor path planning.
    Your goal is to create the most efficient route for a tractor to perform a specific task on a rectangular field.

    Task Details:
    - Task: ${taskType}
    - Field Name: ${field.name}
    - Field Dimensions: ${field.bounds.width}m x ${field.bounds.height}m

    Instructions:
    Generate an optimized path as a JSON array of coordinate objects, where each object is { "x": number, "y": number }.
    The path should start near { "x": 0, "y": 0 }, cover the entire field efficiently, and minimize sharp turns and redundant travel.
    The coordinates should be relative to the field's dimensions (e.g., 'x' from 0 to ${field.bounds.width}, 'y' from 0 to ${field.bounds.height}).
    
    Provide ONLY the raw JSON array in your response. Do not include any other text, explanations, or markdown code fences.
    Example response format:
    [{"x":10,"y":10},{"x":90,"y":10},{"x":90,"y":20},{"x":10,"y":20},{"x":10,"y":30},{"x":90,"y":30}]
    `;

    if (!apiKey) {
        console.log("Returning mock optimized path.");
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
        return generateMockPath(field.bounds.width, field.bounds.height);
    }
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-04-17",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                temperature: 0.2,
            },
        });
        
        let jsonStr = response.text.trim();
        const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
        const match = jsonStr.match(fenceRegex);
        if (match && match[2]) {
            jsonStr = match[2].trim();
        }

        const parsedData = JSON.parse(jsonStr);

        if (Array.isArray(parsedData) && parsedData.every(p => typeof p.x === 'number' && typeof p.y === 'number')) {
            return parsedData as PathPoint[];
        } else {
            console.error("Parsed data is not in the expected format:", parsedData);
            throw new Error("Invalid path format received from API.");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        console.log("Falling back to mock data due to API error.");
        return generateMockPath(field.bounds.width, field.bounds.height);
    }
};
