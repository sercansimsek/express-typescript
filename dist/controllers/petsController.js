"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPet = exports.getPets = void 0;
const pets_1 = require("../data/pets");
const getPets = (req, res) => {
    const { species, adopted, minAge, maxAge } = req.query;
    let filteredPets = pets_1.pets;
    if (maxAge) {
        filteredPets = filteredPets.filter((pet) => pet.age <= JSON.parse(maxAge));
    }
    if (minAge) {
        filteredPets = filteredPets.filter((pet) => pet.age >= JSON.parse(minAge));
    }
    if (adopted) {
        filteredPets = filteredPets.filter((pet) => pet.adopted === JSON.parse(adopted));
    }
    if (species) {
        filteredPets = filteredPets.filter((pet) => pet.species.toLowerCase() === species.toLowerCase());
    }
    res.json(filteredPets);
};
exports.getPets = getPets;
const getPet = (req, res) => {
    try {
        const petId = req.params.id;
        const selectedPet = pets_1.pets.find((pet) => pet.id === Number(petId));
        if (!selectedPet) {
            res.status(404).json({ message: "Pet not found!" });
            return;
        }
        res.json(selectedPet);
    }
    catch (error) {
        console.error(`Id not found`, error instanceof Error ? error.message : String(error));
        res.status(404).json({ message: "Invalid id" });
    }
};
exports.getPet = getPet;
