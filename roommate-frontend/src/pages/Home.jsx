import { useEffect, useState } from "react";
import { getProfiles, likeUser } from "../services/api";
import MatchCard from "../components/MatchCard";

const Home = () => {
  const [profiles, setProfiles] = useState([]);
  const [index, setIndex] = useState(0);

  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    const res = await getProfiles({});
    setProfiles(res.data);
  };

  const next = () => setIndex(index + 1);

  const current = profiles[index];

  const handleLike = async () => {
    const res = await likeUser({
      from_user: userId,
      to_user: current.user_id,
    });

    if (res.data.match) {
      alert("🎉 It's a Match!");
    }

    next();
  };

  if (!current) return <p>No more matches</p>;

  return (
    <div className="min-h-screen bg-gray-100 pb-20">

      {/* HEADER */}
      <div className="p-4 bg-white shadow flex justify-between">
        <h1 className="text-xl font-bold">Discover</h1>
        <button className="border px-3 py-1 rounded">Filters</button>
      </div>

      {/* CARD */}
      <div className="p-4">
        <MatchCard
          profile={current}
          onLike={handleLike}
          onSkip={next}
        />
      </div>

      {/* BOTTOM NAV */}
      <div className="fixed bottom-0 w-full bg-white shadow flex justify-around p-3">
        <span>🏠</span>
        <span>❤️</span>
        <span>💬</span>
        <span>🔔</span>
        <span>👤</span>
      </div>

    </div>
  );
};

export default Home;