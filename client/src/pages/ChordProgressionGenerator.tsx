import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Music, Play, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ChordProgression, GenerateProgressionRequest } from "../../shared/schema";
import ChordProgressionForm from "@/components/ChordProgressionForm";
import ChordProgressionDisplay from "@/components/ChordProgressionDisplay";
import SavedProgressions from "@/components/SavedProgressions";

export default function ChordProgressionGenerator() {
  const [generatedProgression, setGeneratedProgression] = useState<ChordProgression | null>(null);
  const { toast } = useToast();

  // Fetch saved progressions
  const { data: savedProgressions, isLoading: loadingProgressions } = useQuery({
    queryKey: ["/api/progressions"],
  });

  // Generate new progression mutation
  const generateMutation = useMutation({
    mutationFn: (data: GenerateProgressionRequest) => 
      apiRequest("/api/progressions/generate", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: (progression: ChordProgression) => {
      setGeneratedProgression(progression);
      queryClient.invalidateQueries({ queryKey: ["/api/progressions"] });
      toast.toast.success("New chord progression generated!");
    },
    onError: (error: Error) => {
      toast.toast.error("Failed to generate progression: " + error.message);
    },
  });

  const handleGenerate = (data: GenerateProgressionRequest) => {
    generateMutation.mutate(data);
  };

  const handleSelectSaved = (progression: ChordProgression) => {
    setGeneratedProgression(progression);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Music className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold text-foreground">Chord Progression Generator</h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Create beautiful chord progressions for your songs with AI-powered suggestions 
          based on mood, genre, and music theory.
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-lg border shadow-sm">
            <h2 className="text-2xl font-semibold mb-4 text-card-foreground">Generate New Progression</h2>
            <ChordProgressionForm 
              onSubmit={handleGenerate} 
              isLoading={generateMutation.isPending}
            />
          </div>

          {/* Saved Progressions */}
          <div className="bg-card p-6 rounded-lg border shadow-sm">
            <h2 className="text-2xl font-semibold mb-4 text-card-foreground">Saved Progressions</h2>
            <SavedProgressions 
              progressions={savedProgressions || []}
              isLoading={loadingProgressions}
              onSelect={handleSelectSaved}
            />
          </div>
        </div>

        {/* Generated Progression Display */}
        <div className="space-y-6">
          {generatedProgression ? (
            <ChordProgressionDisplay progression={generatedProgression} />
          ) : (
            <div className="bg-card p-8 rounded-lg border shadow-sm text-center">
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Music className="h-16 w-16 opacity-50" />
                <p className="text-lg">Select your mood and genre to generate a chord progression</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}