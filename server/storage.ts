import { ChordProgression, InsertChordProgression } from "../shared/schema.js";

export interface IStorage {
  // Chord progressions
  getChordProgressions(): Promise<ChordProgression[]>;
  getChordProgressionById(id: string): Promise<ChordProgression | null>;
  createChordProgression(progression: InsertChordProgression): Promise<ChordProgression>;
  updateChordProgression(id: string, progression: Partial<InsertChordProgression>): Promise<ChordProgression | null>;
  deleteChordProgression(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private chordProgressions: ChordProgression[] = [];
  private nextId = 1;

  async getChordProgressions(): Promise<ChordProgression[]> {
    return [...this.chordProgressions];
  }

  async getChordProgressionById(id: string): Promise<ChordProgression | null> {
    return this.chordProgressions.find(p => p.id === id) || null;
  }

  async createChordProgression(progression: InsertChordProgression): Promise<ChordProgression> {
    const newProgression: ChordProgression = {
      ...progression,
      id: (this.nextId++).toString(),
    };
    this.chordProgressions.push(newProgression);
    return newProgression;
  }

  async updateChordProgression(id: string, updates: Partial<InsertChordProgression>): Promise<ChordProgression | null> {
    const index = this.chordProgressions.findIndex(p => p.id === id);
    if (index === -1) return null;

    this.chordProgressions[index] = { ...this.chordProgressions[index], ...updates };
    return this.chordProgressions[index];
  }

  async deleteChordProgression(id: string): Promise<boolean> {
    const index = this.chordProgressions.findIndex(p => p.id === id);
    if (index === -1) return false;

    this.chordProgressions.splice(index, 1);
    return true;
  }
}