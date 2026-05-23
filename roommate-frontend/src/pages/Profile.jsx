import { useEffect, useState } from "react";
import { getProfiles } from "../services/api";

export default function Profile() {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const res = await getProfiles();
      setProfiles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-6 flex justify-center items-center">

      <div className="w-full max-w-md space-y-6">

        {profiles.map((p, i) => (
          <div
            key={i}
            className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-6 text-center"
          >

            {/* Avatar */}
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-indigo-500 text-white flex items-center justify-center text-2xl font-bold">
              {p.name?.charAt(0)}
            </div>

            {/* Name */}
            <h2 className="text-xl font-semibold text-gray-800">
              {p.name}
            </h2>

            {/* Bio */}
            <p className="text-gray-500 text-sm mb-4">
              {p.bio || "No bio added"}
            </p>

            {/* Info */}
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-700 mt-4">

              <div className="bg-gray-100 p-2 rounded-lg">
                📍 {p.city}
              </div>

              <div className="bg-gray-100 p-2 rounded-lg">
                💰 {p.budget}
              </div>

              <div className="bg-gray-100 p-2 rounded-lg">
                🛏 {p.room}
              </div>

              <div className="bg-gray-100 p-2 rounded-lg">
                🚬 {p.smoking}
              </div>

              <div className="bg-gray-100 p-2 rounded-lg">
                🐶 {p.pets}
              </div>

              <div className="bg-gray-100 p-2 rounded-lg">
                👤 {p.gender}
              </div>

            </div>
          </div>
        ))}

        {profiles.length === 0 && (
          <p className="text-white text-center">
            No profile found 😢
          </p>
        )}
      </div>
    </div>
  );
}