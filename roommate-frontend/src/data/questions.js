const questions = [
  {
    key: "name",
    question: "👋 What's your full name?",
    type: "text"
  },
  {
    key: "city",
    question: "📍 Which city are you in?",
    type: "city"
  },
  {
    key: "budget",
    question: "💰 What's your monthly budget?",
    type: "options",
    options: ["₹5k - ₹10k", "₹10k - ₹20k", "₹20k+"]
  },
  {
    key: "gender",
    question: "Your gender?",
    type: "options",
    options: ["Male", "Female", "Other"]
  }
];

export default questions;