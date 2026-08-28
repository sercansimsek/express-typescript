"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.petRouter = void 0;
const express_1 = __importDefault(require("express"));
const petsController_1 = require("../controllers/petsController");
const petsMiddleware_1 = require("../middleware/petsMiddleware");
exports.petRouter = express_1.default.Router();
exports.petRouter.get("/", petsController_1.getPets);
exports.petRouter.get("/:id", petsMiddleware_1.validateNumericId, petsMiddleware_1.pleaseAuth, petsController_1.getPet);
