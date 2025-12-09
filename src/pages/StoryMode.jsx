const StoryMode = ({ gameState }) => {
  const { playerName, selectedCharacter } = gameState;

  return (
    <div className="min-h-screen bg-[#F5F1E6] flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white border-2 border-[#1A1C23] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6">
        <h1 className="font-serif text-2xl md:text-3xl font-black mb-4">
          Story Mode – Coming Soon
        </h1>
        <p className="mb-2">
          Agent <span className="font-bold">{playerName || "Unknown"}</span>,
          you are currently playing as{" "}
          <span className="font-bold">
            {selectedCharacter?.name || "no one yet"}
          </span>
          .
        </p>
        <p className="text-sm text-[#4A4A4A]">
          This is where we’ll build episode-based missions that follow the Spy x
          Family anime. For now, this is just a placeholder screen.
        </p>
      </div>
    </div>
  );
};

export default StoryMode;
