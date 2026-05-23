import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => navigate("/auth"), 2000);
  }, []);

  return (
    <div className="h-screen flex items-center justify-center text-2xl">
      Roommate Finder 🚀
    </div>
  );
}