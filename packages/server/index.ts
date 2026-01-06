import express, { type Request, type Response } from 'express';
import { config } from 'dotenv';

import z from 'zod';
import { chatService } from './services/chat.service';

config();
const useAI = false;

const app = express();
app.use(express.json());
const port = process.env.PORT || 5000;

app.get('/api/hello', (request: Request, response: Response) => {
  response.json({ message: 'Olá!' });
});

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(5, 'Prompt is required')
    .max(1000, 'Prompt is too long.(Max 1000 characters)'),
  conversationId: z.uuid(),
});

app.post('/api/chat', async (request: Request, response: Response) => {
  const parseResult = chatSchema.safeParse(request.body);
  if (!parseResult.success) {
    return response.status(400).json(z.treeifyError(parseResult.error));
  }

  const { prompt, conversationId } = request.body;

  try {
    let result = 'No AI was used';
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
});

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});
