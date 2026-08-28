"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const pets_1 = require("./data/pets");
const cors_1 = __importDefault(require("cors"));
const petsRoutes_1 = require("./routes/petsRoutes");
const PORT = 8000;
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use("/", petsRoutes_1.petsRoutes);
app.get("/:id", (req, res) => {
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
});
app.use((req, res) => {
    res.statusCode = 404;
    res.json({ message: "Route does not exist" });
});
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
