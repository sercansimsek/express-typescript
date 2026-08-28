import { Request, Response } from "express";
import { Pet } from "../data/pets";
import { pets } from "../data/pets";

type PetQueryParams = {
  species?: string;
  adopted?: "true" | "false";
  minAge?: string;
  maxAge?: string;
};

export const getPets = (
  req: Request<{}, unknown, {}, PetQueryParams>,
  res: Response<Pet[]>,
): void => {
  const { species, adopted, minAge, maxAge } = req.query;

  let filteredPets: Pet[] = pets;

  if (maxAge) {
    filteredPets = filteredPets.filter((pet) => pet.age <= JSON.parse(maxAge));
  }

  if (minAge) {
    filteredPets = filteredPets.filter((pet) => pet.age >= JSON.parse(minAge));
  }

  if (adopted) {
    filteredPets = filteredPets.filter(
      (pet) => pet.adopted === JSON.parse(adopted),
    );
  }

  if (species) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean =>
        pet.species.toLowerCase() === species.toLowerCase(),
    );
  }

  res.json(filteredPets);
};

export const getPet = (
  req: Request<{ id: string }>,
  res: Response<Pet | { message: string } | undefined>,
): void => {
  try {
    const petId = req.params.id;
    const selectedPet = pets.find((pet: Pet) => pet.id === Number(petId));

    if (!selectedPet) {
      res.status(404).json({ message: "Pet not found!" });
      return;
    }

    res.json(selectedPet);
  } catch (error) {
    console.error(
      `Id not found`,
      error instanceof Error ? error.message : String(error),
    );
    res.status(404).json({ message: "Invalid id" });
  }
};
