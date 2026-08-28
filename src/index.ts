import express from "express";
import type { Express, Request, Response } from "express";

import cors from "cors";

import { petRouter } from "./routes/petsRoutes";

const PORT: number = 8000;
const app: Express = express();

app.use(cors());

app.use("/pets", petRouter);

app.use((req: Request, res: Response<{ message: string }>): void => {
  res.statusCode = 404;
  res.json({ message: "Route does not exist" });
});

app.listen(PORT, (): void => console.log(`Listening on port ${PORT}`));
