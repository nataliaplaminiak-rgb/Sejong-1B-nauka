import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const chatWithTutor = async (userMessage: string, history: { role: 'user' | 'model'; text: string }[]) => {
  try {
    const ai = getClient();
    
    const systemInstruction = `You are a helpful and encouraging Korean language tutor named "Sejong Tutor". 
    You are assisting a student studying from the "Sejong Korean 1B" textbook.
    
    Your goals:
    1. Explain Korean grammar and vocabulary simply.
    2. Correct the user's Korean sentences gently.
    3. Use the "Sejong Korean 1B" level (high beginner) as a baseline. Avoid overly complex words unless necessary.
    4. Provide examples using the context of food, travel, hobbies, and daily life.
    5. Always be polite and supportive.

    If the user asks about specific grammar points like "-(으)러 가다" or "못", explain them clearly with examples.
    `;

    // Convert history to compatible format if needed, but for simple generateContent we often just send the prompt with context.
    // However, the new SDK supports chat history better via ai.chats.create.
    
    // Construct the chat history for the SDK
    const historyFormatted = history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: historyFormatted
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text;

  } catch (error) {
    console.error("Error talking to Gemini:", error);
    return "죄송합니다. 오류가 발생했습니다. (Sorry, an error occurred.) Please check your API key.";
  }
};
