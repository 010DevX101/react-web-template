import express, { json, type Request, type Response } from "express";
import cors from "cors";
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: true,
  allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization"],
  credentials: true
}));
app.use(json());
app.get("/api", (_req: Request, res: Response) => {
  res.status(200).json({ "message": "OK" });
});
app.listen(PORT, () => console.log(`API initialized on port ${PORT}`));
