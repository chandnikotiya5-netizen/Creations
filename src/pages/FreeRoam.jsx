const FreeRoam = ({ gameState }) => {
  const { playerName, selectedCharacter } = gameState;

  return (
    <div className="min-h-screen bg-[#1A1C23] text-[#F5F1E6] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-[#0F1115] border border-[#4A6C6F] p-6">
        <h1 className="font-serif text-2xl md:text-3xl font-black mb-4">
          Free Roam – Prototype
        </h1>
        <p className="mb-2">
          Agent <span className="font-bold">{playerName || "Unknown"}</span>,
          roaming as{" "}
          <span className="font-bold">
            {selectedCharacter?.name || "no one yet"}
          </span>
          .
        </p>
        <p className="text-sm text-[#E5E1D8] mb-2">
          Here we’ll eventually show a simple map of Berlint with clickable
          locations (Forger apartment, Eden Academy, streets, park, etc.).
        </p>
        <p className="text-xs text-[#4A6C6F]">
          For now this is just a placeholder to prove the game flow works:
          Landing → Character → Mode → (Story/Free Roam).
        </p>
      </div>
    </div>
  );
};

export default FreeRoam;
