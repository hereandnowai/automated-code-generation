
import { GoogleGenAI, HarmCategory, HarmBlockThreshold, Chat } from "@google/genai";
import type { ChatMessage } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

let chat: Chat | null = null;

export function resetChat(): void {
  chat = null;
}

function initializeChat(history: ChatMessage[] = []): Chat {
    const chatHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.content }]
    }));

    chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: chatHistory,
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
            topP: 1,
            topK: 1,
            maxOutputTokens: 8192,
            safetySettings: safetySettings,
        },
    });
    return chat;
}

export async function* getAiResponseStream(
  messages: ChatMessage[]
): AsyncGenerator<string, void, unknown> {
  if (!chat) { 
      // Initialize with all messages except the last one (which is the new user prompt)
      initializeChat(messages.slice(0, -1));
  }

  const lastMessage = messages[messages.length - 1];
  if (lastMessage.role !== 'user' || !chat) {
    return;
  }
  
  try {
    const result = await chat.sendMessageStream({ message: lastMessage.content });

    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch(error) {
      console.error("Error in sendMessageStream:", error);
      yield "An error occurred while communicating with the AI. Please check the console for details.";
  }
}
