import 'dotenv/config';
import express, { type Request, type Response } from "express";

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "test"});
})

app.listen(PORT, () => {
  console.log(`Server's running at http://localhost:${PORT}`);
})