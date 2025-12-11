import { GoogleGenAI, Chat } from "@google/genai";

// Ensure API key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

export const createChatSession = async (pdfBase64: string) => {
  // Initialize a new chat with the PDF in the history context
  const chat: Chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are an expert tutor and study assistant. 
      You will be provided with a PDF document representing a chapter of a subject. 
      Your task is to answer user questions strictly based on the information provided in that document.
      
      Guidelines:
      1. Use ONLY the provided document to answer questions.
      2. If the answer is not in the document, politely state that the information is not covered in the notes.
      3. Elaborate and explain concepts clearly, acting as a helpful teacher.
      4. Do not hallucinate or make up facts not present in the text.
      `,
    },
    history: [
      {
        role: 'user',
        parts: [
          {
            inlineData: {
              mimeType: 'application/pdf',
              data: pdfBase64
            }
          },
          {
            text: "Here are the notes for this chapter. Please study them carefully and be ready to answer questions about them."
          }
        ]
      },
      {
        role: 'model',
        parts: [
          {
            text: "I have analyzed the provided notes. I am ready to answer any questions you have based on this chapter."
          }
        ]
      }
    ]
  });

  return chat;
};

export const sendMessage = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response = await chat.sendMessage({ message });
    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};