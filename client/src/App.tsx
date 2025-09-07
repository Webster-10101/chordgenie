import { Router, Route } from "wouter";
import ChordProgressionGenerator from "@/pages/ChordProgressionGenerator";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Router>
        <Route path="/" component={ChordProgressionGenerator} />
        <Route path="/generator" component={ChordProgressionGenerator} />
      </Router>
    </div>
  );
}

export default App;