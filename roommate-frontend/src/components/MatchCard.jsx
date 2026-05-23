const MatchCard = ({ profile, onLike, onSkip }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      
      <img
        src={profile.image || "https://source.unsplash.com/400x300/?person"}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {profile.name}, {profile.age}
        </h2>

        <p className="text-gray-500">{profile.city}</p>

        <p className="mt-2 text-sm">{profile.bio}</p>

        <div className="flex gap-3 mt-4">
          <button
            onClick={onSkip}
            className="flex-1 bg-gray-200 p-2 rounded-lg"
          >
            ❌ Skip
          </button>

          <button
            onClick={onLike}
            className="flex-1 bg-pink-500 text-white p-2 rounded-lg"
          >
            ❤️ Like
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchCard;