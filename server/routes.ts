import { Router } from "express";
import { z } from "zod";
import { IStorage } from "./storage.js";
import { AIChordProgressionService } from "./ai-service.js";
import { 
  generateProgressionRequestSchema, 
  insertChordProgressionSchema,
  chordProgressionSchema 
} from "../shared/schema.js";

export function createRoutes(storage: IStorage) {
  const router = Router();
  const aiService = new AIChordProgressionService();

  // Get all chord progressions
  router.get("/api/progressions", async (req, res) => {
    try {
      const progressions = await storage.getChordProgressions();
      res.json(progressions);
    } catch (error) {
      console.error("Error getting progressions:", error);
      res.status(500).json({ error: "Failed to get progressions" });
    }
  });

  // Get chord progression by ID
  router.get("/api/progressions/:id", async (req, res) => {
    try {
      const progression = await storage.getChordProgressionById(req.params.id);
      if (!progression) {
        return res.status(404).json({ error: "Progression not found" });
      }
      res.json(progression);
    } catch (error) {
      console.error("Error getting progression:", error);
      res.status(500).json({ error: "Failed to get progression" });
    }
  });

  // Generate new chord progression using AI
  router.post("/api/progressions/generate", async (req, res) => {
    try {
      const requestData = generateProgressionRequestSchema.parse(req.body);
      const progression = await aiService.generateChordProgression(requestData);
      
      // Save the generated progression
      const savedProgression = await storage.createChordProgression({
        name: progression.name,
        chords: progression.chords,
        key: progression.key,
        mode: progression.mode,
        genre: progression.genre,
        mood: progression.mood,
        timeSignature: progression.timeSignature,
        tempo: progression.tempo,
        description: progression.description,
        romanNumerals: progression.romanNumerals,
      });

      res.json(savedProgression);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.issues });
      }
      console.error("Error generating progression:", error);
      res.status(500).json({ error: "Failed to generate progression" });
    }
  });

  // Save a custom chord progression
  router.post("/api/progressions", async (req, res) => {
    try {
      const progressionData = insertChordProgressionSchema.parse(req.body);
      const savedProgression = await storage.createChordProgression(progressionData);
      res.status(201).json(savedProgression);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid progression data", details: error.issues });
      }
      console.error("Error saving progression:", error);
      res.status(500).json({ error: "Failed to save progression" });
    }
  });

  // Update chord progression
  router.patch("/api/progressions/:id", async (req, res) => {
    try {
      const updates = insertChordProgressionSchema.partial().parse(req.body);
      const updatedProgression = await storage.updateChordProgression(req.params.id, updates);
      
      if (!updatedProgression) {
        return res.status(404).json({ error: "Progression not found" });
      }
      
      res.json(updatedProgression);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid update data", details: error.issues });
      }
      console.error("Error updating progression:", error);
      res.status(500).json({ error: "Failed to update progression" });
    }
  });

  // Delete chord progression
  router.delete("/api/progressions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteChordProgression(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Progression not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting progression:", error);
      res.status(500).json({ error: "Failed to delete progression" });
    }
  });

  return router;
}