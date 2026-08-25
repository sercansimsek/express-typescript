"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const pets_1 = require("./data/pets");
const cors_1 = __importDefault(require("cors"));
const PORT = 8000;
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.get("/", (req, res) => {
    res.json(pets_1.pets);
});
app.get("/:id", (req, res) => {
    const petId = req.params.id;
    const selectedPet = pets_1.pets.find((pet) => pet.id === Number(petId));
    res.json(selectedPet);
});
app.use((req, res) => {
    res.statusCode = 404;
    res.json({ message: "Route does not exist" });
});
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
