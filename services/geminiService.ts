import { GoogleGenAI } from "@google/genai";
import { UserProfile, LinkItem } from "../types";

// Helper to get client safely
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateCreativeBio = async (currentProfile: UserProfile, vibe: string): Promise<string> => {
  const ai = getClient();
  if (!ai) throw new Error("API Key not configured");

  const prompt = `
    Rewrite the following social media bio to be more "${vibe}". 
    Current Bio: "${currentProfile.bio}"
    Username: "${currentProfile.username}"
    
    Keep it under 150 characters. Add appropriate emojis. Return ONLY the new bio text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text?.trim() || currentProfile.bio;
  } catch (error) {
    console.error("Gemini Bio Error:", error);
    throw error;
  }
};

export const suggestLinkTitles = async (links: LinkItem[]): Promise<LinkItem[]> => {
  const ai = getClient();
  if (!ai) throw new Error("API Key not configured");

  if (links.length === 0) return [];

  const linksList = links.map(l => `- ${l.url} (Current Title: ${l.title})`).join('\n');
  const prompt = `
    Analyze these links and suggest short, catchy, clickable titles for a Link-in-Bio page.
    Match the tone of a popular content creator.
    
    Links:
    ${linksList}

    Return the result as a JSON array of objects with 'id' (matching the input index starting at 0) and 'newTitle'.
    Example: [{"id": 0, "newTitle": "My Cool Art"}, ...]
    Do not use markdown code blocks. Just raw JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const text = response.text?.replace(/```json/g, '').replace(/```/g, '').trim();
    if (!text) return links;

    const suggestions = JSON.parse(text);
    
    // Map suggestions back to original links
    // Note: In a real scenario, matching by ID is safer, but index reliance is used here for simplicity with the prompt
    const newLinks = [...links];
    suggestions.forEach((s: {id: number, newTitle: string}) => {
      if (newLinks[s.id]) {
        newLinks[s.id] = { ...newLinks[s.id], title: s.newTitle };
      }
    });
    return newLinks;

  } catch (error) {
    console.error("Gemini Link Title Error:", error);
    return links;
  }
};
