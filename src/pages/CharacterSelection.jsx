import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

// Temporary local character data (instead of backend API)
const LOCAL_CHARACTERS = [
  {
    id: "loid",
    name: "Loid Forger",
    code_name: "TWILIGHT",
    role: "Spy",
    image_url:
      "https://i.pinimg.com/736x/07/c8/51/07c8511136f66a701ba9327ecb660888.jpg",
    bio: "A top-class spy from Westalis tasked with infiltrating Ostania under the alias Loid Forger.",
    abilities: ["Disguise", "Hand-to-hand combat", "Tactical genius"],
  },
  {
    id: "yor",
    name: "Yor Forger",
    code_name: "THORN PRINCESS",
    role: "Assassin",
    image_url:
      "https://i.pinimg.com/736x/07/c8/51/07c8511136f66a701ba9327ecb660888.jpg",
    bio: "An unassuming city hall clerk who secretly works as the deadly assassin 'Thorn Princess'.",
    abilities: ["Super strength", "Agility", "Assassination skills"],
  },
  {
    id: "anya",
    name: "Anya Forger",
    code_name: "EXPERIMENT 007",
    role: "Telepath",
    image_url:
      "https://i.pinimg.com/736x/56/f9/04/56f90473bf08145317c3d101eff101c5.jpg",
    bio: "A telepathic child who can read minds, adopted by Loid as part of Operation Strix.",
    abilities: ["Telepathy", "Chaos energy", "Peanut motivation"],
  },
  {
    id: "damian",
    name: "Damian Desmond",
    code_name: "HEIR",
    role: "Student",
    image_url:
      "https://i.pinimg.com/736x/6e/19/0e/6e190e3b5c008f844edd12cc1c8f439c.jpg",
    bio: "The second son of Donovan Desmond and Anya's elite classmate at Eden Academy.",
    abilities: ["Prestige pressure", "Hidden kindness", "Leadership"],
  },
];

const CharacterSelection = ({ gameState, setGameState }) => {
  const navigate = useNavigate();
  const [characters, setCharacters] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  useEffect(() => {
    if (!gameState.playerName) {
      navigate("/");
      return;
    }
    // Instead of fetching from backend, use local data
    setCharacters(LOCAL_CHARACTERS);
  }, [gameState.playerName, navigate]);

  const selectCharacter = (character) => {
    setSelectedCharacter(character);
  };

  const confirmSelection = () => {
    if (!selectedCharacter) {
      toast.error("Please select a character");
      return;
    }
    setGameState((prev) => ({ ...prev, selectedCharacter }));
    navigate("/mode-select");
  };

  if (!characters.length) {
    return (
      <div className="min-h-screen bg-[#F5F1E6] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-[#4A6C6F] border-t-transparent rounded-full mx-auto mb-4" />
          <p className="font-mono text-[#4A6C6F]">Loading agents...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F1E6]">
      {/* Header */}
      <div className="border-b-2 border-[#1A1C23] bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                data-testid="back-button"
                onClick={() => navigate("/")}
                className="border-2 border-[#1A1C23] px-4 py-2 flex items-center gap-2 hover:bg-[#1A1C23] hover:text-white transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <div>
                <h1 className="font-serif text-2xl md:text-3xl font-black text-[#1A1C23]">
                  Select Your Agent
                </h1>
                <p className="font-mono text-xs text-[#4A6C6F] tracking-widest uppercase">
                  Agent: {gameState.playerName}
                </p>
              </div>
            </div>
            <button
              data-testid="confirm-character-button"
              onClick={confirmSelection}
              disabled={!selectedCharacter}
              className="px-6 py-3 bg-[#1A1C23] text-[#F5F1E6] font-bold text-lghover:bg-[#9E2A2B] disabled:opacity-40 disabled:cursor-not-allowed shadow-[4px_4px_0px_0px_#F4ACB7]"
            >
              Continue
              <CheckCircle2 className="w-5 h-5 ml-2 inline-block" />
            </button>
          </div>
        </div>
      </div>

      {/* Character Grid */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {characters.map((character, index) => (
            <motion.div
              key={character.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => selectCharacter(character)}
              data-testid={`character-card-${character.id}`}
              className={`cursor-pointer bg-[#F0EAD6] border-2 overflow-hidden ${
                selectedCharacter?.id === character.id
                  ? "border-[#9E2A2B] shadow-[6px_6px_0px_0px_#9E2A2B]"
                  : "border-[#1A1C23] shadow-[4px_4px_0px_0px_#1A1C23]"
              }`}
            >
              {/* Character Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={character.image_url}
                  alt={character.name}
                  className="w-40 h-32 object-cover object-top rounded-md"
                />
                {selectedCharacter?.id === character.id && (
                  <div className="absolute inset-0 bg-[#9E2A2B]/20 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-white" />
                  </div>
                )}
              </div>

              {/* Character Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1A1C23]">
                      {character.name}
                    </h3>
                    {character.code_name && (
                      <p className="font-mono text-xs text-[#9E2A2B] tracking-wider">
                        CODE: {character.code_name}
                      </p>
                    )}
                  </div>
                  <span className="px-2 py-1 bg-[#4A6C6F] text-white text-xs font-mono rounded">
                    {character.role}
                  </span>
                </div>

                <p className="text-sm text-[#4A4A4A] mb-3">{character.bio}</p>

                <div className="border-t border-[#1A1C23]/20 pt-3">
                  <p className="font-mono text-xs text-[#4A6C6F] uppercase tracking-wide mb-2">
                    Abilities:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {character.abilities.slice(0, 3).map((ability, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-[#F4ACB7] text-[#1A1C23] text-xs rounded"
                      >
                        {ability}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CharacterSelection;
