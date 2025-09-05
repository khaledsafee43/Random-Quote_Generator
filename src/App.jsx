import React, { useState } from "react";
import { motion } from "framer-motion";

const quotes = [
  "The best way to predict the future is to invent it. – Alan Kay",
  "Life is 10% what happens to us and 90% how we react to it. – Charles R. Swindoll",
  "Do one thing every day that scares you. – Eleanor Roosevelt",
  "Dream big and dare to fail. – Norman Vaughan",
  "Happiness is not something ready-made. It comes from your own actions. – Dalai Lama",
];

export default function App() {
  const [quote, setQuote] = useState(quotes[0]);

  // نقل قول جدید
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  // خواندن متن
  const speakQuote = () => {
    const speech = new SpeechSynthesisUtterance(quote);
    speech.lang = "fa-IR"; // فارسی
    window.speechSynthesis.speak(speech);
  };

  // کپی به کلیپ‌بورد
  const copyQuote = async () => {
    await navigator.clipboard.writeText(quote);
    alert("✅ متن کپی شد!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-500 to-purple-600 text-white p-6">
      <motion.div
        key={quote}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-xl bg-white/10 p-6 rounded-2xl shadow-lg"
      >
        <p className="text-xl font-semibold mb-4">{quote}</p>

        <div className="flex justify-center gap-3 flex-wrap">
          <button
            onClick={getRandomQuote}
            className="px-4 py-2 bg-yellow-400 text-black font-bold rounded-xl shadow hover:bg-yellow-300 transition"
          >
            🔀 New Quote
          </button>
          <button
            onClick={speakQuote}
            className="px-4 py-2 bg-blue-400 text-black font-bold rounded-xl shadow hover:bg-blue-300 transition"
          >
            🔊 Read
          </button>
          <button
            onClick={copyQuote}
            className="px-4 py-2 bg-green-400 text-black font-bold rounded-xl shadow hover:bg-green-300 transition"
          >
            📋 Copy
          </button>
        </div>
      </motion.div>
    </div>
  );
}
