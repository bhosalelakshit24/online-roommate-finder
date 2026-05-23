import { useState } from "react";
import { signupUser, loginUser, checkProfile } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = async () => {
  try {
    if (isLogin) {
      const res = await loginUser(form); // ✅ FIXED
      const user = res.data.user;

      localStorage.setItem("user_id", user.id);

      const check = await checkProfile(user.id);

      if (check.data && check.data.exists) {
        navigate("/home");
      } else {
        navigate("/onboarding");
      }

    } else {
      const res = await signupUser(form); // ✅ FIXED

      const user = res.data.user;

      localStorage.setItem("user_id", user.id);

      navigate("/onboarding");
    }

  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }

};

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">

      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl w-80">

        <h2 className="text-white text-xl text-center mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {!isLogin && (
          <input name="name" placeholder="Name" onChange={handleChange} className="w-full mb-3 p-3 rounded-lg" />
        )}

        <input name="email" placeholder="Email" onChange={handleChange} className="w-full mb-3 p-3 rounded-lg" />
        <input name="password" placeholder="Password" type="password" onChange={handleChange} className="w-full mb-3 p-3 rounded-lg" />

        <button onClick={handleSubmit} className="w-full py-3 bg-indigo-500 text-white rounded-lg">
          {isLogin ? "Login" : "Create Account"}
        </button>

        <p onClick={() => setIsLogin(!isLogin)} className="text-white text-center mt-4 cursor-pointer">
          {isLogin ? "Sign Up" : "Login"}
        </p>

      </div>
    </div>
  );
}