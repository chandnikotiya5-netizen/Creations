import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Film, MapPinned, ArrowLeft } from "lucide-react";

const ModeSelect = ({ gameState }) => {
  const navigate = useNavigate();
  const { playerName, selectedCharacter } = gameState;

  useEffect(() => {
    if (!playerName) navigate("/");
    if (!selectedCharacter) navigate("/character-select");
  }, [playerName, selectedCharacter, navigate]);

  if (!playerName || !selectedCharacter) return null;

  return (
    <div className="min-h-screen bg-[#1A1C23] text-[#F5F1E6] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-[#0F1115] border-2 border-[#F5F1E6] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-6 md:p-10">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/character-select")}
            className="flex items-center gap-2 px-4 py-2 border border-[#F5F1E6]/60 text-sm hover:bg-[#F5F1E6] hover:text-[#1A1C23] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="text-right">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#F4ACB7]">
              Agent {playerName}
            </p>
            <p className="font-serif text-lg">
              Playing as <span className="font-bold">{selectedCharacter.name}</span>
            </p>
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#4A6C6F] mb-2">
            Operation Strix – Mode Select
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-black">
            Choose How You Want to Play
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onClick={() => navigate("/story")}
            className="cursor-pointer bg-[#1A1C23] border border-[#F5F1E6]/40 p-6 flex flex-col justify-between hover:border-[#F4ACB7] hover:shadow-[6px_6px_0px_0px_#F4ACB7] transition"
          >
            <div className="flex items-center gap-3 mb-4">
              <Film className="w-7 h-7 text-[#F4ACB7]" />
              <h2 className="font-serif text-xl font-bold">Story Missions</h2>
            </div>
            <p className="text-sm">
              Follow the anime storyline with episode-based missions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate("/free-roam")}
            className="cursor-pointer bg-[#1A1C23] border border-[#F5F1E6]/40 p-6 flex flex-col justify-between hover:border-[#9E2A2B] hover:shadow-[6px_6px_0px_0px_#9E2A2B] transition"
          >
            <div className="flex items-center gap-3 mb-4">
              <MapPinned className="w-7 h-7 text-[#9E2A2B]" />
              <h2 className="font-serif text-xl font-bold">Free Roam</h2>
            </div>
            <p className="text-sm">
              Explore Berlint freely without following the main story.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ModeSelect;
