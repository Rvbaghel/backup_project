import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  CheckCircle
} from "lucide-react";
import Navbar from "../components/Navbar";

const ART_DATA = {
  alphabets: [
    { id: 1, label: "Letter A", symbol: "A", description: "Looks like a mountain with a bridge in the middle!", color: "text-purple-600", bgColor: "bg-purple-50" },
    { id: 2, label: "Letter B", symbol: "B", description: "Two round bumps stacked together!", color: "text-indigo-600", bgColor: "bg-indigo-50" },
    { id: 3, label: "Letter C", symbol: "C", description: "A curved shape like an open moon!", color: "text-pink-600", bgColor: "bg-pink-50" },
    { id: 4, label: "Letter D", symbol: "D", description: "One straight line and one big curve!", color: "text-blue-600", bgColor: "bg-blue-50" },
    { id: 5, label: "Letter E", symbol: "E", description: "Three small lines connected to one long line!", color: "text-green-600", bgColor: "bg-green-50" },
    { id: 6, label: "Letter F", symbol: "F", description: "Like E but missing the bottom line!", color: "text-yellow-600", bgColor: "bg-yellow-50" },
    { id: 7, label: "Letter G", symbol: "G", description: "A round curve with a small line inside!", color: "text-orange-600", bgColor: "bg-orange-50" },
    { id: 8, label: "Letter H", symbol: "H", description: "Two tall lines joined by a bridge!", color: "text-red-600", bgColor: "bg-red-50" },
    { id: 9, label: "Letter I", symbol: "I", description: "A simple straight standing line!", color: "text-cyan-600", bgColor: "bg-cyan-50" },
    { id: 10, label: "Letter J", symbol: "J", description: "A hook shape going down and curving!", color: "text-teal-600", bgColor: "bg-teal-50" },
    { id: 11, label: "Letter K", symbol: "K", description: "A straight line with two arms!", color: "text-violet-600", bgColor: "bg-violet-50" },
    { id: 12, label: "Letter L", symbol: "L", description: "A corner shape like a right angle!", color: "text-amber-600", bgColor: "bg-amber-50" },
    { id: 13, label: "Letter M", symbol: "M", description: "Looks like two mountains together!", color: "text-fuchsia-600", bgColor: "bg-fuchsia-50" },
    { id: 14, label: "Letter N", symbol: "N", description: "A zig-zag line connecting two sides!", color: "text-rose-600", bgColor: "bg-rose-50" },
    { id: 15, label: "Letter O", symbol: "O", description: "A perfect round circle!", color: "text-sky-600", bgColor: "bg-sky-50" },
    { id: 16, label: "Letter P", symbol: "P", description: "A straight line with one round bump!", color: "text-lime-600", bgColor: "bg-lime-50" },
    { id: 17, label: "Letter Q", symbol: "Q", description: "Like O but with a small tail!", color: "text-emerald-600", bgColor: "bg-emerald-50" },
    { id: 18, label: "Letter R", symbol: "R", description: "Like P but with a leg!", color: "text-blue-700", bgColor: "bg-blue-100" },
    { id: 19, label: "Letter S", symbol: "S", description: "A smooth curve like a snake!", color: "text-pink-700", bgColor: "bg-pink-100" },
    { id: 20, label: "Letter T", symbol: "T", description: "A top line with a center stick!", color: "text-purple-700", bgColor: "bg-purple-100" },
    { id: 21, label: "Letter U", symbol: "U", description: "A cup shape open at the top!", color: "text-indigo-700", bgColor: "bg-indigo-100" },
    { id: 22, label: "Letter V", symbol: "V", description: "A sharp angle pointing down!", color: "text-orange-700", bgColor: "bg-orange-100" },
    { id: 23, label: "Letter W", symbol: "W", description: "Two V shapes joined together!", color: "text-red-700", bgColor: "bg-red-100" },
    { id: 24, label: "Letter X", symbol: "X", description: "Two crossing lines!", color: "text-cyan-700", bgColor: "bg-cyan-100" },
    { id: 25, label: "Letter Y", symbol: "Y", description: "A fork shape splitting at top!", color: "text-teal-700", bgColor: "bg-teal-100" },
    { id: 26, label: "Letter Z", symbol: "Z", description: "A zig-zag from top to bottom!", color: "text-yellow-700", bgColor: "bg-yellow-100" }
  ],

  digits: [
    { id: 27, label: "Number 0", symbol: "0", description: "A round circle like the letter O!", color: "text-blue-600", bgColor: "bg-blue-50" },
    { id: 28, label: "Number 1", symbol: "1", description: "A straight standing line!", color: "text-green-600", bgColor: "bg-green-50" },
    { id: 29, label: "Number 2", symbol: "2", description: "Curve from top then slide down!", color: "text-purple-600", bgColor: "bg-purple-50" },
    { id: 30, label: "Number 3", symbol: "3", description: "Two curves stacked like waves!", color: "text-pink-600", bgColor: "bg-pink-50" },
    { id: 31, label: "Number 4", symbol: "4", description: "Looks like an open box with a leg!", color: "text-indigo-600", bgColor: "bg-indigo-50" },
    { id: 32, label: "Number 5", symbol: "5", description: "Top line, curve, then bottom!", color: "text-yellow-600", bgColor: "bg-yellow-50" },
    { id: 33, label: "Number 6", symbol: "6", description: "A loop with a tail inside!", color: "text-orange-600", bgColor: "bg-orange-50" },
    { id: 34, label: "Number 7", symbol: "7", description: "A top line then slide down!", color: "text-red-600", bgColor: "bg-red-50" },
    { id: 35, label: "Number 8", symbol: "8", description: "Two circles stacked together!", color: "text-cyan-600", bgColor: "bg-cyan-50" },
    { id: 36, label: "Number 9", symbol: "9", description: "A circle with a tail going down!", color: "text-teal-600", bgColor: "bg-teal-50" }
  ]
};

const ArtLearningPhase = () => {
  const navigate = useNavigate();

  const [category, setCategory] = useState<"alphabets" | "digits">("alphabets");
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentList = ART_DATA[category];
  const currentItem = currentList[currentIndex];

  const progress = ((currentIndex + 1) / currentList.length) * 100;

  return (
    <div className="h-screen bg-[#FAF9FF] flex flex-col font-sans overflow-hidden">
      <Navbar />

      {/* ✅ SCROLL FIX */}
      <main className="flex-1 overflow-y-auto max-w-6xl mx-auto w-full px-6 py-8 md:py-24">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">

          <button
            onClick={() => navigate("/games/art-info")}
            className="bg-white px-5 py-2.5 rounded-2xl shadow-md hover:scale-105 transition-all text-slate-700 flex items-center gap-2 font-black uppercase text-xs tracking-widest border-b-4 border-slate-200"
          >
            <ArrowLeft size={18} /> Exit Studio
          </button>

          {/* PROGRESS BAR */}
          <div className="w-full max-w-sm bg-white p-1.5 rounded-full shadow-inner border-2 border-slate-100 flex items-center gap-3">
            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 transition-all duration-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-black text-slate-400 text-xs min-w-[45px]">
              {currentIndex + 1} / {currentList.length}
            </span>
          </div>
        </div>

        {/* ✅ CATEGORY SWITCH */}
        <div className="flex gap-4 mb-8 justify-center">
          <button
            onClick={() => {
              setCategory("alphabets");
              setCurrentIndex(0);
            }}
            className={`px-6 py-3 rounded-2xl font-black text-xs uppercase ${
              category === "alphabets"
                ? "bg-purple-600 text-white"
                : "bg-white text-slate-400"
            }`}
          >
            Alphabets
          </button>

          <button
            onClick={() => {
              setCategory("digits");
              setCurrentIndex(0);
            }}
            className={`px-6 py-3 rounded-2xl font-black text-xs uppercase ${
              category === "digits"
                ? "bg-blue-600 text-white"
                : "bg-white text-slate-400"
            }`}
          >
            Digits
          </button>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* LEFT CARD */}
          <div className="bg-white rounded-[3rem] p-12 shadow-2xl border-b-[12px] border-slate-100 flex flex-col items-center justify-center min-h-[350px]">

            <div className={`p-10 ${currentItem.bgColor} rounded-[2.5rem] mb-6`}>
              <h1 className={`text-9xl font-black ${currentItem.color}`}>
                {currentItem.symbol}
              </h1>
            </div>

            <h2 className="text-4xl font-black text-slate-800 uppercase italic">
              {currentItem.label}
            </h2>
          </div>

          {/* RIGHT CARD */}
          <div className="flex flex-col gap-6">

            <div className="bg-purple-600 rounded-[2rem] p-5 text-center">
              <h2 className="text-white text-3xl font-black uppercase">
                Learning Mode
              </h2>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border-b-[10px] border-purple-500">

              <div className="flex items-center gap-3 mb-4 text-purple-500">
                <Lightbulb size={28} />
                <h3 className="text-xl font-black uppercase">
                  Robot Tips:
                </h3>
              </div>

              <p className="text-xl font-bold text-slate-600 italic mb-6">
                "{currentItem.description}"
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 font-black text-slate-400 text-sm">
                  <CheckCircle className="text-green-500" size={20} />
                  Watch the lines!
                </div>
                <div className="flex items-center gap-3 font-black text-slate-400 text-sm">
                  <CheckCircle className="text-green-500" size={20} />
                  Remember the shape!
                </div>
              </div>

              {/* NAV BUTTONS */}
              <div className="flex gap-4">

                <button
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex(currentIndex - 1)}
                  className="flex-1 py-4 bg-slate-50 text-slate-400 rounded-2xl font-black disabled:opacity-50"
                >
                  Back
                </button>

                <button
                  onClick={() => {
                    if (currentIndex < currentList.length - 1) {
                      setCurrentIndex(currentIndex + 1);
                    } else {
                      if (category === "alphabets") {
                        setCategory("digits");
                        setCurrentIndex(0);
                      } else {
                        navigate("/games/art-info");
                      }
                    }
                  }}
                  className="flex-[2] py-4 bg-purple-600 text-white rounded-2xl font-black flex items-center justify-center gap-2"
                >
                  {currentIndex === currentList.length - 1
                    ? "Start Drawing!"
                    : "Next"}
                  <ArrowRight size={18} />
                </button>

              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtLearningPhase;