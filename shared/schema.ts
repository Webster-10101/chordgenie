import { z } from "zod";

// Musical enums and constants
export const MUSICAL_KEYS = [
  "C", "C#", "Db", "D", "D#", "Eb", "E", "F", "F#", "Gb", "G", "G#", "Ab", "A", "A#", "Bb", "B"
] as const;

export const MODES = [
  "ionian", "dorian", "phrygian", "lydian", "mixolydian", "aeolian", "locrian"
] as const;

export const GENRES = [
  "folk", "pop", "rock", "jazz", "blues", "melodic-house", "ambient", "classical", "country", "indie"
] as const;

export const MOODS = [
  "happy", "sad", "melancholy", "energetic", "calm", "mysterious", "romantic", "dark", "uplifting", "contemplative"
] as const;

export const CHORD_QUALITIES = [
  "major", "minor", "diminished", "augmented", "major7", "minor7", "dominant7", "sus2", "sus4", "add9"
] as const;

// Chord schema
export const chordSchema = z.object({
  id: z.string(),
  root: z.enum(MUSICAL_KEYS),
  quality: z.enum(CHORD_QUALITIES),
  name: z.string(), // e.g., "C major", "Am7", etc.
  frets: z.array(z.number()).optional(), // Guitar fret positions (6 strings)
  pianoKeys: z.array(z.string()).optional(), // Piano key positions
});

// Chord progression schema
export const chordProgressionSchema = z.object({
  id: z.string(),
  name: z.string(),
  chords: z.array(chordSchema),
  key: z.enum(MUSICAL_KEYS),
  mode: z.enum(MODES),
  genre: z.enum(GENRES),
  mood: z.enum(MOODS),
  timeSignature: z.string().default("4/4"),
  tempo: z.number().optional(),
  description: z.string().optional(),
  romanNumerals: z.array(z.string()).optional(), // e.g., ["I", "V", "vi", "IV"]
});

// User input schema for generating progressions
export const generateProgressionRequestSchema = z.object({
  mood: z.enum(MOODS),
  genre: z.enum(GENRES),
  key: z.enum(MUSICAL_KEYS).optional(),
  mode: z.enum(MODES).optional(),
  complexity: z.enum(["simple", "moderate", "complex"]).default("moderate"),
  length: z.number().min(2).max(16).default(4), // Number of chords
});

// Types
export type Chord = z.infer<typeof chordSchema>;
export type ChordProgression = z.infer<typeof chordProgressionSchema>;
export type GenerateProgressionRequest = z.infer<typeof generateProgressionRequestSchema>;

// Insert schemas (for forms)
export const insertChordProgressionSchema = chordProgressionSchema.omit({ id: true });
export type InsertChordProgression = z.infer<typeof insertChordProgressionSchema>;

export const insertGenerateProgressionRequestSchema = generateProgressionRequestSchema;
export type InsertGenerateProgressionRequest = z.infer<typeof insertGenerateProgressionRequestSchema>;