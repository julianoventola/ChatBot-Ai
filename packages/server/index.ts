import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import { router } from './routes';
config();

const app = express();
app.use(
  cors({
    origin: 'http://localhost:5173',
    optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
  })
);

app.use(express.json());
const port = process.env.PORT || 5000;

app.use('/api', router);

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});
