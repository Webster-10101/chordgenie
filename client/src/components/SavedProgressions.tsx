import { Music, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChordProgression } from "../../shared/schema";

interface SavedProgressionsProps {
  progressions: ChordProgression[];
  isLoading: boolean;
  onSelect: (progression: ChordProgression) => void;
}

export default function SavedProgressions({ progressions, isLoading, onSelect }: SavedProgressionsProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="ml-2">Loading progressions...</span>
      </div>
    );
  }

  if (!progressions?.length) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Music className="h-12 w-12 mx-auto mb-2 opacity-50" />
        <p>No saved progressions yet</p>
        <p className="text-sm">Generate your first chord progression above</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-64 overflow-y-auto">
      {progressions.map((progression) => (
        <div
          key={progression.id}
          className="p-3 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
          onClick={() => onSelect(progression)}
          data-testid={`card-progression-${progression.id}`}
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h4 className="font-medium text-sm" data-testid={`text-progression-name-${progression.id}`}>
                {progression.name}
              </h4>
              <div className="text-xs text-muted-foreground mt-1">
                <span>{progression.key} {progression.mode}</span>
                <span className="mx-1">•</span>
                <span>{progression.genre}</span>
                <span className="mx-1">•</span>
                <span>{progression.mood}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {progression.chords.map(chord => chord.name).join(" - ")}
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(progression);
              }}
              data-testid={`button-select-${progression.id}`}
            >
              Select
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}