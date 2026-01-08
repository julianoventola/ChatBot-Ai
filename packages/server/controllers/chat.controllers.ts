import type { Request, Response } from 'express';
import z from 'zod';
import { chatService } from '../services/chat.service';

const useAI = false;

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(5, 'Prompt is required')
    .max(1000, 'Prompt is too long.(Max 1000 characters)'),
  conversationId: z.uuid(),
});

export const chatController = {
  async sendMessage(request: Request, response: Response) {
    const parseResult = chatSchema.safeParse(request.body);
    if (!parseResult.success) {
      return response.status(400).json(z.treeifyError(parseResult.error));
    }

    const { prompt, conversationId } = request.body;

    try {
      let result = 'No AI was used';
      if (!useAI) {
        await new Promise((resolve) => {
          setTimeout(resolve, 3000);
        });
      }
      if (useAI) {
        const { id, message } = await chatService.sendMessge(
          prompt,
          conversationId
        );
        result = message;
      }
      return response.json({ prompt, message: result });
    } catch (error) {
      return response
        .status(500)
        .json({ prompt, message: 'Deu algo errado na chamada' });
    }
  },
};
