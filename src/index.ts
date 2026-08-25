import express from "express";
import type { Express, Request, Response } from "express";
import { pets } from "./data/pets";
import cors from "cors";

import type { Pet } from "./data/pets";

const PORT: number = 8000;
const app: Express = express();

app.use(cors());

app.get("/", (req: Request, res: Response<Pet[]>): void => {
  res.json(pets);
});

app.get(
  "/:id",
  (req: Request<{ id: string }>, res: Response<Pet | undefined>): void => {
    const petId = req.params.id;
    const selectedPet = pets.find((pet: Pet) => pet.id === Number(petId));

    res.json(selectedPet);
  },
);

app.use((req: Request, res: Response<{ message: string }>): void => {
  res.statusCode = 404;
  res.json({ message: "Route does not exist" });
});

app.listen(PORT, (): void => console.log(`Listening on port ${PORT}`));
