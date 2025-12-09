import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CharacterSelection from "./pages/CharacterSelection";
import ModeSelect from "./pages/ModeSelect";
import StoryMode from "./pages/StoryMode";
import FreeRoam from "./pages/FreeRoam";
import { Toaster } from "sonner";
import "./index.css";

function App() {
  const [gameState, setGameState] = useState({
    playerName: "",
    selectedCharacter: null,
  });

  return (
    <div className="min-h-screen">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<LandingPage setGameState={setGameState} />}
          />
          <Route
            path="/character-select"
            element={
              <CharacterSelection
                gameState={gameState}
                setGameState={setGameState}
              />
            }
          />
          <Route
            path="/mode-select"
            element={<ModeSelect gameState={gameState} />}
          />
          <Route
            path="/story"
            element={<StoryMode gameState={gameState} />}
          />
          <Route
            path="/free-roam"
            element={<FreeRoam gameState={gameState} />}
          />
        </Routes>
      </BrowserRouter>
      <Toaster richColors />
    </div>
  );
}

export default App;
