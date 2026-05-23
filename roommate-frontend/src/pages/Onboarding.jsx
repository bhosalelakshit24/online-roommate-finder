import React, { useState, useEffect } from "react";
import questions from "../data/questions";
import CityAutocomplete from "../components/CityAutocomplete";
import { saveProfile } from "../services/api.js";

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const [selected, setSelected] = useState(null);
  const [input, setInput] = useState("");
  const [profile, setProfile] = useState({});

  const current = questions[step];

  useEffect(() => {
    let i = 0;
    setDisplayText("");
    setShowOptions(false);
    setSelected(null);
    setInput("");

    const text = current.question;

    const startTyping = setTimeout(() => {
      const typing = setInterval(() => {
        setDisplayText((prev) => prev + text.charAt(i));
        i++;

        if (i >= text.length) {
          clearInterval(typing);
          setTimeout(() => setShowOptions(true), 300);
        }
      }, 25);
    }, 400);

    return () => clearTimeout(startTyping);
  }, [step]);

  const handleAnswer = async (value) => {
    if (!value) return;

    setSelected(value);

    const updatedProfile = {
      ...profile,
      [current.key]: value
    };

    setProfile(updatedProfile);

    setTimeout(async () => {
      if (step < questions.length - 1) {
        setStep((prev) => prev + 1);
      } else {
        const user_id = localStorage.getItem("user_id");

        const finalData = {
          user_id,
          ...updatedProfile
        };

        console.log("FINAL PROFILE:", finalData);

        try {
          await saveProfile(finalData);
          window.location.href = "/home";
        } catch (err) {
          console.error(err);
        }
      }
    }, 300);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-700">
      <div className="w-[420px] p-6 rounded-3xl bg-white/10 backdrop-blur-lg shadow-xl">

        {/* Robot */}
        <div className="flex items-start gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
            🤖
          </div>
          <div className="bg-white px-4 py-2 rounded-xl text-gray-800 min-h-[40px]">
            {displayText}
            <span className="animate-pulse">|</span>
          </div>
        </div>

        {/* TEXT */}
        {showOptions && current.type === "text" && (
          <div className="flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAnswer(input)}
              className="flex-1 px-4 py-3 rounded-xl"
            />
            <button onClick={() => handleAnswer(input)}>➤</button>
          </div>
        )}

        {/* OPTIONS */}
        {showOptions && current.type === "options" && (
          <div className="space-y-3">
            {current.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                className={`w-full py-3 rounded-xl ${
                  selected === opt
                    ? "bg-blue-500 text-white"
                    : "bg-white"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {/* CITY */}
        {showOptions && current.type === "city" && (
          <CityAutocomplete onSelect={(city) => handleAnswer(city)} />
        )}

        <p className="text-center text-white mt-4">
          {step + 1} / {questions.length}
        </p>
      </div>
    </div>
  );
};

export default Onboarding;