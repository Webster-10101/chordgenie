import { Chord } from "../../shared/schema";

interface PianoKeyboardProps {
  chord: Chord;
}

export default function PianoKeyboard({ chord }: PianoKeyboardProps) {
  const pianoKeys = chord.pianoKeys || [];
  
  // Generate an octave of piano keys
  const whiteKeys = ["C", "D", "E", "F", "G", "A", "B"];
  const blackKeys = ["C#", "D#", null, "F#", "G#", "A#", null]; // null for positions without black keys
  
  // Extract note names from piano keys (remove octave numbers)
  const activeNotes = pianoKeys.map(key => key.replace(/\d/, ""));
  
  return (
    <div className="w-full max-w-lg mx-auto">
      <h4 className="text-center text-lg font-medium mb-4">Piano Keyboard</h4>
      
      <div className="relative bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
        <div className="relative flex">
          {/* White keys */}
          {whiteKeys.map((note, index) => {
            const isActive = activeNotes.includes(note);
            return (
              <div
                key={`white-${note}`}
                className={`
                  w-12 h-32 border border-gray-300 dark:border-gray-600 rounded-b-md mr-1 last:mr-0
                  flex items-end justify-center pb-2 text-xs font-medium
                  ${isActive 
                    ? "bg-blue-200 dark:bg-blue-700 text-blue-800 dark:text-blue-200" 
                    : "bg-white dark:bg-gray-100 text-gray-600 dark:text-gray-700"
                  }
                `}
              >
                {note}
              </div>
            );
          })}
          
          {/* Black keys overlay */}
          <div className="absolute top-0 left-0 flex">
            {blackKeys.map((note, index) => {
              if (!note) {
                return <div key={`black-space-${index}`} className="w-12 mr-1" />;
              }
              
              const isActive = activeNotes.includes(note);
              return (
                <div
                  key={`black-${note}`}
                  className={`
                    w-8 h-20 rounded-b-md -ml-4 mr-1 z-10
                    flex items-end justify-center pb-1 text-xs font-medium
                    ${isActive 
                      ? "bg-blue-600 dark:bg-blue-500 text-white" 
                      : "bg-gray-800 dark:bg-gray-900 text-white"
                    }
                  `}
                >
                  <span className="text-[10px]">{note}</span>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Chord information */}
        <div className="mt-4 text-center">
          <div className="text-sm text-muted-foreground">
            Notes: {pianoKeys.length > 0 ? activeNotes.join(", ") : "No notes specified"}
          </div>
        </div>
      </div>
    </div>
  );
}