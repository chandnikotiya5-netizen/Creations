import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Crosshair, Users, Map, Sparkles } from "lucide-react";
import { toast } from "sonner";

const LandingPage = ({ setGameState }) => {
  const navigate = useNavigate();
  const [playerName, setPlayerName] = useState("");

  const startGame = () => {
    if (!playerName.trim()) {
      toast.error("Please enter your agent name");
      return;
    }
    setGameState((prev) => ({ ...prev, playerName: playerName.trim() }));
    navigate("/character-select");
  };

  return (
    <div className="min-h-screen bg-[#F5F1E6] relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1694429641314-bda3574ddad2?crop=entropy&cs=srgb&fm=jpg&q=85)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1C23]/90 to-[#1A1C23]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl w-full"
        >
          {/* Hero Section */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6"
            >
              <h1 className="font-serif text-5xl md:text-7xl font-black text-white tracking-tight mb-4">
                OPERATION STRIX
              </h1>
              <div className="inline-block bg-[#9E2A2B] text-white px-6 py-2 shadow-[4px_4px_0px_0px_#F4ACB7]">
                <p className="font-mono text-sm tracking-widest uppercase">
                  The Game
                </p>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[#F5F1E6] text-lg md:text-2xl font-sans max-w-2xl mx-auto leading-relaxed mb-8"
            >
              Step into the world of Spy x Family. Play as your favorite
              character, complete story missions, or explore the open world of
              Ostania.
            </motion.p>
          </div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          >
            <div className="bg-[#F0EAD6] p-6 border border-[#1A1C23] shadow-sm flex flex-col items-center text-center">
              <Users className="w-8 h-8 text-[#4A6C6F] mb-3" />
              <h3 className="font-serif text-xl font-bold text-[#1A1C23] mb-2">
                All Characters
              </h3>
              <p className="text-[#4A4A4A] text-sm">
                Play as Loid, Yor, Anya, and all major characters from the anime
              </p>
            </div>

            <div className="bg-[#F0EAD6] p-6 border border-[#1A1C23] shadow-sm flex flex-col items-center text-center">
              <Crosshair className="w-8 h-8 text-[#9E2A2B] mb-3" />
              <h3 className="font-serif text-xl font-bold text-[#1A1C23] mb-2">
                Story Missions
              </h3>
              <p className="text-[#4A4A4A] text-sm">
                Follow the anime storyline through episodic missions
              </p>
            </div>

            <div className="bg-[#F0EAD6] p-6 border border-[#1A1C23] shadow-sm flex flex-col items-center text-center">
              <Map className="w-8 h-8 text-[#F4ACB7] mb-3" />
              <h3 className="font-serif text-xl font-bold text-[#1A1C23] mb-2">
                Free Roam
              </h3>
              <p className="text-[#4A4A4A] text-sm">
                Explore Berlint City and interact with the world freely
              </p>
            </div>
          </motion.div>

          {/* Start Game Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-white/95 p-8 border-2 border-[#1A1C23] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
              <div className="flex flex-col items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-[#9E2A2B]" />
                <h2 className="font-serif text-2xl font-black text-[#1A1C23]">
                  Begin Your Mission
                </h2>
              </div>
              <p className="text-[#4A4A4A] mb-6 font-sans">
                Enter your agent code name to start
              </p>

              <div className="space-y-4">
                <div className="text-left">
                  <label className="font-mono text-xs tracking-widest uppercase text-[#4A6C6F] mb-2 block">
                    Agent Code Name
                  </label>
                  <input
                    data-testid="player-name-input"
                    type="text"
                    placeholder="Enter your name..."
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && startGame()}
                    className="
                    w-full 
                    text-lg 
                    px-4 
                    py-4 
                    bg-[#F5F1E6] 
                    border-2 
                    border-[#1A1C23] 
                    focus:ring-2 
                    focus:ring-[#4A6C6F] 
                    font-sans"
                  />
                </div>

                <button
                  data-testid="start-mission-button"
                  onClick={startGame}
                  className="w-full px-8 py-6 bg-[#1A1C23] text-[#F5F1E6] font-black uppercase tracking-widest hover:bg-[#9E2A2B] shadow-[4px_4px_0px_0px_#F4ACB7] hover:shadow-[6px_6px_0px_0px_#F4ACB7] text-lg transition"
                >
                  Start Mission
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
