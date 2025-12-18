import express, { type Request, type Response } from 'express';
import { config } from 'dotenv';

config();

const app = express();
const port = process.env.PORT || 3000;

app.get('/api/hello', (request: Request, response: Response) => {
  response.json({ message: 'Olá você!' });
});

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});
