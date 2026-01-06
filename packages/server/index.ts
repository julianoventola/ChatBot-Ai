import express, { type Request, type Response } from 'express';
import { config } from 'dotenv';
import { router } from './routes';
config();

const app = express();
app.use(express.json());
const port = process.env.PORT || 5000;

app.use('/api', router);

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});
