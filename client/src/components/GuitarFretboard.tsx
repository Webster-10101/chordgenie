import { Chord } from "../../shared/schema";

interface GuitarFretboardProps {
  chord: Chord;
}

export default function GuitarFretboard({ chord }: GuitarFretboardProps) {
  const stringNames = ["E", "A", "D", "G", "B", "E"];
  const frets = chord.frets || [0, 0, 0, 0, 0, 0];

  return (
    <div className="w-full max-w-md mx-auto">
      <h4 className="text-center text-lg font-medium mb-4">Guitar Fretboard</h4>
      
      <div className="relative">
        {/* Fretboard */}
        <svg
          viewBox="0 0 300 200"
          className="w-full h-48 border rounded-lg bg-amber-50 dark:bg-amber-900/20"
        >
          {/* Strings */}
          {Array.from({ length: 6 }, (_, stringIndex) => (
            <line
              key={`string-${stringIndex}`}
              x1="40"
              y1={30 + stringIndex * 25}
              x2="280"
              y2={30 + stringIndex * 25}
              stroke="currentColor"
              strokeWidth="1"
              className="opacity-60"
            />
          ))}
          
          {/* Frets */}
          {Array.from({ length: 6 }, (_, fretIndex) => (
            <line
              key={`fret-${fretIndex}`}
              x1={60 + fretIndex * 35}
              y1="20"
              x2={60 + fretIndex * 35}
              y2="155"
              stroke="currentColor"
              strokeWidth="2"
              className="opacity-40"
            />
          ))}
          
          {/* Nut */}
          <line
            x1="40"
            y1="20"
            x2="40"
            y2="155"
            stroke="currentColor"
            strokeWidth="4"
          />
          
          {/* Finger positions */}
          {frets.map((fret, stringIndex) => {
            if (fret === -1) return null; // Muted string
            
            const x = fret === 0 ? 30 : 42.5 + (fret - 0.5) * 35;
            const y = 30 + stringIndex * 25;
            
            return (
              <circle
                key={`finger-${stringIndex}`}
                cx={x}
                cy={y}
                r="8"
                fill={fret === 0 ? "none" : "currentColor"}
                stroke="currentColor"
                strokeWidth="2"
                className={fret === 0 ? "opacity-60" : "opacity-90"}
              />
            );
          })}
          
          {/* String labels */}
          {stringNames.map((name, index) => (
            <text
              key={`label-${index}`}
              x="15"
              y={35 + index * 25}
              textAnchor="middle"
              fontSize="12"
              fill="currentColor"
              className="font-medium"
            >
              {name}
            </text>
          ))}
          
          {/* Fret numbers */}
          {Array.from({ length: 5 }, (_, index) => (
            <text
              key={`fret-num-${index}`}
              x={77.5 + index * 35}
              y="175"
              textAnchor="middle"
              fontSize="10"
              fill="currentColor"
              className="opacity-60"
            >
              {index + 1}
            </text>
          ))}
        </svg>
        
        {/* Legend */}
        <div className="mt-4 text-center text-sm text-muted-foreground">
          <div className="flex justify-center items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 border-2 border-current rounded-full opacity-60"></div>
              <span>Open string</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-current rounded-full opacity-90"></div>
              <span>Finger position</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}