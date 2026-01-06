import OpenAI from 'openai';
import { conversationRespository } from '../repositories/conversation.repository';

const client = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: process.env.API_KEY,
});

type ChatResponse = {
  id: string;
  message: string;
};

export const chatService = {
  async sendMessge(
    prompt: string,
    conversationId: string
  ): Promise<ChatResponse> {
    const completion = await client.chat.completions.create({
      messages: [{ role: 'system', content: prompt }],
      model: 'deepseek-chat',
      // conversationId: getLastResponseId("test")
    });
    let id = '123';
    let result = 'No AI response';
    if (completion && completion.choices.length) {
      conversationRespository.setLastResponseId(conversationId, completion.id);
      result = completion.choices[0]!.message.content as string;
    }
    return { id: completion.id || id, message: result };
  },
};
