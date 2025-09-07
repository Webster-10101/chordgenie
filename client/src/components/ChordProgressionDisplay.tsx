import { useState } from "react";
import { Music, Piano, Guitar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChordProgression } from "../../shared/schema";
import GuitarFretboard from "@/components/GuitarFretboard";
import PianoKeyboard from "@/components/PianoKeyboard";

interface ChordProgressionDisplayProps {
  progression: ChordProgression;
}

export default function ChordProgressionDisplay({ progression }: ChordProgressionDisplayProps) {
  const [viewMode, setViewMode] = useState<"guitar" | "piano">("guitar");
  const [currentChordIndex, setCurrentChordIndex] = useState(0);

  const currentChord = progression.chords[currentChordIndex];

  return (
    <div className="bg-card p-6 rounded-lg border shadow-sm space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2 text-card-foreground">{progression.name}</h2>
        <p className="text-muted-foreground">{progression.description}</p>
        <div className="flex justify-center gap-4 mt-2 text-sm text-muted-foreground">
          <span>Key: {progression.key} {progression.mode}</span>
          <span>•</span>
          <span>Genre: {progression.genre}</span>
          <span>•</span>
          <span>Mood: {progression.mood}</span>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="flex justify-center gap-2">
        <Button
          variant={viewMode === "guitar" ? "default" : "outline"}
          size="sm"
          onClick={() => setViewMode("guitar")}
          data-testid="button-guitar-view"
        >
          <Guitar className="h-4 w-4 mr-1" />
          Guitar
        </Button>
        <Button
          variant={viewMode === "piano" ? "default" : "outline"}
          size="sm"
          onClick={() => setViewMode("piano")}
          data-testid="button-piano-view"
        >
          <Piano className="h-4 w-4 mr-1" />
          Piano
        </Button>
      </div>

      {/* Chord Progression Overview */}
      <div className="text-center">
        <h3 className="text-lg font-medium mb-3">Chord Progression</h3>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {progression.chords.map((chord, index) => (
            <Button
              key={index}
              variant={index === currentChordIndex ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentChordIndex(index)}
              data-testid={`button-chord-${index}`}
            >
              {chord.name}
            </Button>
          ))}
        </div>
        {progression.romanNumerals && (
          <div className="text-sm text-muted-foreground">
            Roman numerals: {progression.romanNumerals.join(" - ")}
          </div>
        )}
      </div>

      {/* Current Chord Display */}
      <div className="text-center mb-4">
        <h4 className="text-xl font-medium mb-2" data-testid="text-current-chord">
          {currentChord.name}
        </h4>
        <p className="text-muted-foreground">
          Chord {currentChordIndex + 1} of {progression.chords.length}
        </p>
      </div>

      {/* Chord Visualization */}
      <div className="bg-background p-4 rounded-lg border">
        {viewMode === "guitar" ? (
          <GuitarFretboard 
            chord={currentChord}
            data-testid="guitar-fretboard"
          />
        ) : (
          <PianoKeyboard 
            chord={currentChord}
            data-testid="piano-keyboard"
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          disabled={currentChordIndex === 0}
          onClick={() => setCurrentChordIndex(Math.max(0, currentChordIndex - 1))}
          data-testid="button-prev-chord"
        >
          Previous Chord
        </Button>
        <Button
          variant="outline"
          disabled={currentChordIndex === progression.chords.length - 1}
          onClick={() => setCurrentChordIndex(Math.min(progression.chords.length - 1, currentChordIndex + 1))}
          data-testid="button-next-chord"
        >
          Next Chord
        </Button>
      </div>
    </div>
  );
}