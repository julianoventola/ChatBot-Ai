import express, { type Request, type Response } from "express";
import { config } from "dotenv";

config()

const app = express()
const port = process.env.PORT || 3000

app.get("/", (request: Request, response: Response) => {
  response.send(process.env.API_KEY)
})


app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);

})