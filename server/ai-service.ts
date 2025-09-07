import OpenAI from "openai";
import { GenerateProgressionRequest, ChordProgression, MUSICAL_KEYS, CHORD_QUALITIES } from "../shared/schema.js";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Music theory knowledge for chord progressions
const COMMON_PROGRESSIONS = {
  folk: ["I", "V", "vi", "IV"],
  pop: ["vi", "IV", "I", "V"],
  rock: ["I", "bVII", "IV", "I"],
  jazz: ["IIM7", "V7", "IM7", "VIM7"],
  blues: ["I7", "I7", "IV7", "I7", "V7", "IV7", "I7", "V7"],
  "melodic-house": ["im", "bVII", "bVI", "bVII"],
};

const MODE_CHORD_QUALITIES = {
  ionian: { I: "major", ii: "minor", iii: "minor", IV: "major", V: "major", vi: "minor", vii: "diminished" },
  dorian: { i: "minor", ii: "minor", bIII: "major", IV: "major", v: "minor", vi: "diminished", bVII: "major" },
  aeolian: { i: "minor", ii: "diminished", bIII: "major", iv: "minor", v: "minor", bVI: "major", bVII: "major" },
};

export class AIChordProgressionService {
  async generateChordProgression(request: GenerateProgressionRequest): Promise<ChordProgression> {
    const prompt = this.buildPrompt(request);
    
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are an expert music theory assistant. Generate chord progressions based on the given parameters. Always respond with valid JSON in the exact format specified."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.8,
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return this.processAIResponse(result, request);
    } catch (error) {
      console.error("AI service error:", error);
      // Fallback to algorithmic generation
      return this.generateFallbackProgression(request);
    }
  }

  private buildPrompt(request: GenerateProgressionRequest): string {
    return `Generate a chord progression with the following parameters:
    - Mood: ${request.mood}
    - Genre: ${request.genre}
    - Key: ${request.key || "C"}
    - Mode: ${request.mode || "ionian"}
    - Complexity: ${request.complexity}
    - Length: ${request.length} chords

    Consider music theory principles:
    - Use appropriate chord functions for the mode
    - Create smooth voice leading between chords
    - Match the mood with appropriate chord qualities and progressions
    - Consider genre-specific conventions

    Return JSON in this exact format:
    {
      "name": "Progression name",
      "description": "Brief description",
      "romanNumerals": ["I", "V", "vi", "IV"],
      "chords": [
        {
          "root": "C",
          "quality": "major",
          "name": "C major",
          "frets": [0, 3, 2, 0, 1, 0],
          "pianoKeys": ["C4", "E4", "G4"]
        }
      ]
    }`;
  }

  private processAIResponse(aiResponse: any, request: GenerateProgressionRequest): ChordProgression {
    const id = Date.now().toString();
    const key = request.key || "C";
    const mode = request.mode || "ionian";

    return {
      id,
      name: aiResponse.name || `${request.mood} ${request.genre} progression`,
      chords: aiResponse.chords || [],
      key,
      mode,
      genre: request.genre,
      mood: request.mood,
      timeSignature: "4/4",
      description: aiResponse.description,
      romanNumerals: aiResponse.romanNumerals,
    };
  }

  private generateFallbackProgression(request: GenerateProgressionRequest): ChordProgression {
    const id = Date.now().toString();
    const key = request.key || "C";
    const mode = request.mode || "ionian";
    
    // Simple fallback progression based on genre
    const baseProgression = COMMON_PROGRESSIONS[request.genre as keyof typeof COMMON_PROGRESSIONS] || ["I", "V", "vi", "IV"];
    const selectedChords = baseProgression.slice(0, request.length);

    const chords = selectedChords.map((roman, index) => {
      const root = this.getRootFromRoman(roman, key);
      const quality = this.getChordQuality(roman);
      
      return {
        id: `${id}-${index}`,
        root,
        quality,
        name: `${root} ${quality}`,
        frets: this.getGuitarFrets(root, quality),
        pianoKeys: this.getPianoKeys(root, quality),
      };
    });

    return {
      id,
      name: `${request.mood} ${request.genre} progression`,
      chords,
      key,
      mode,
      genre: request.genre,
      mood: request.mood,
      timeSignature: "4/4",
      description: `A ${request.complexity} ${request.mood} progression in ${key} ${mode}`,
      romanNumerals: selectedChords,
    };
  }

  private getRootFromRoman(roman: string, key: string): typeof MUSICAL_KEYS[number] {
    // Simplified mapping - in a real app, this would be more sophisticated
    const keyIndex = MUSICAL_KEYS.indexOf(key as any);
    const romanToSemitones: { [key: string]: number } = {
      "I": 0, "ii": 2, "iii": 4, "IV": 5, "V": 7, "vi": 9, "vii": 11,
      "bVII": 10, "bVI": 8, "bIII": 3
    };

    const semitones = romanToSemitones[roman.replace(/[^a-zA-Z]/g, "")] || 0;
    const resultIndex = (keyIndex + semitones) % 12;
    return MUSICAL_KEYS[resultIndex];
  }

  private getChordQuality(roman: string): typeof CHORD_QUALITIES[number] {
    if (roman.includes("7")) return "dominant7";
    if (roman.includes("M7")) return "major7";
    if (roman.includes("m7")) return "minor7";
    if (roman.toLowerCase() === roman) return "minor";
    if (roman.includes("dim")) return "diminished";
    return "major";
  }

  private getGuitarFrets(root: string, quality: string): number[] {
    // Simplified chord shapes - in a real app, this would be a comprehensive database
    const chordShapes: { [key: string]: number[] } = {
      "C_major": [0, 3, 2, 0, 1, 0],
      "G_major": [3, 2, 0, 0, 3, 3],
      "Am_minor": [0, 0, 2, 2, 1, 0],
      "F_major": [1, 1, 3, 3, 2, 1],
      "D_major": [-1, -1, 0, 2, 3, 2],
      "Em_minor": [0, 2, 2, 0, 0, 0],
    };

    const key = `${root}_${quality}`.replace(" ", "_");
    return chordShapes[key] || [0, 0, 0, 0, 0, 0];
  }

  private getPianoKeys(root: string, quality: string): string[] {
    // Basic triad construction
    const noteToNum: { [key: string]: number } = {
      "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4,
      "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11
    };

    const numToNote = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const rootNum = noteToNum[root];

    let intervals: number[] = [];
    switch (quality) {
      case "major":
        intervals = [0, 4, 7];
        break;
      case "minor":
        intervals = [0, 3, 7];
        break;
      case "diminished":
        intervals = [0, 3, 6];
        break;
      default:
        intervals = [0, 4, 7];
    }

    return intervals.map(interval => {
      const noteNum = (rootNum + interval) % 12;
      return `${numToNote[noteNum]}4`;
    });
  }
}