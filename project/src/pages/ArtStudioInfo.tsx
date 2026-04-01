import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, BookOpen, Sparkles, Palette, PenTool } from "lucide-react";
import Navbar from "../components/Navbar";

// Update these imports to your Art Studio assets when ready
import studioBg from "../assets/drawing.png"; 
import learnArtThumb from "../assets/lr_shape.png"; 
import drawThumb from "../assets/gm_shape.png";

const ArtStudioInfo = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans overflow-x-hidden">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. HERO & CONTENT WRAPPER */}
      <div className="relative flex-grow flex flex-col items-center pt-32 pb-20 px-6">
        
        {/* Blurred Background Layer (Creative Studio Theme) */}
        <div className="absolute inset-0 z-0">
          <img 
            src={studioBg} 
            alt="Art Background" 
           className="w-full h-full object-cover brightness-90 will-change-transform" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-slate-900/40 to-slate-900/90" />
        </div>

        {/* 3. CENTERED CONTENT */}
        <div className="relative z-10 max-w-5xl w-full mx-auto">
          
          {/* Back Button */}
          <button 
            onClick={() => navigate("/")}
            className="mb-8 flex items-center gap-2 text-white/90 font-black uppercase tracking-widest hover:text-white transition-all group scale-90 origin-left"
          >
            <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-md group-hover:-translate-x-2 transition-transform shadow-lg">
              <ArrowLeft size={20} />
            </div>
            Back to World
          </button>

          {/* Title Section */}
          <div className="mb-12 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-2xl italic tracking-tighter uppercase mb-2">
              Art <span className="text-purple-400">Studio</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-bold drop-shadow-md flex items-center gap-2 justify-center md:justify-start">
              <Palette className="text-purple-400" size={24} /> Draw, Learn, and Create with Robot!
            </p>
          </div>

          {/* 4. DUAL PHASE CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            
            {/* --- LEARNING PHASE (Characters & Symbols) --- */}
            <div className="group bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border-4 border-white hover:border-purple-400 transition-all duration-300">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={learnArtThumb} 
                  alt="Learning Symbols" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <h3 className="absolute bottom-4 left-6 text-2xl font-black text-white">Symbol Gallery</h3>
              </div>
              <div className="p-8 bg-white flex flex-col flex-grow">
                <p className="text-xs font-black uppercase tracking-widest mb-3 text-purple-500 italic">Phase 01</p>
                <p className="text-slate-600 font-bold text-sm mb-8 leading-relaxed">
                  Discover letters, numbers, and cool symbols! Remember their labels to unlock the drawing pad.
                </p>
                <button 
                  onClick={() => navigate("/games/art/learning-info")}
                  className="mt-auto flex items-center justify-center gap-3 w-full py-4 bg-purple-500 text-white text-lg font-black rounded-2xl shadow-[0_6px_0_0_#6b21a8] active:translate-y-1 active:shadow-none transition-all uppercase"
                >
                  LEARN <BookOpen size={20} />
                </button>
              </div>
            </div>

            {/* --- DRAWING PHASE (Canvas Mode) --- */}
            <div className="group bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border-4 border-white hover:border-pink-400 transition-all duration-300">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={drawThumb} 
                  alt="Drawing Mode" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <h3 className="absolute bottom-4 left-6 text-2xl font-black text-white">Canvas Master</h3>
              </div>
              <div className="p-8 bg-white flex flex-col flex-grow">
                <p className="text-xs font-black uppercase tracking-widest mb-3 text-pink-500 italic">Phase 02</p>
                <p className="text-slate-600 font-bold text-sm mb-8 leading-relaxed">
                  The Robot will give you a label. Can you draw the correct symbol? Let's see your artistic skills!
                </p>
                <button 
                  onClick={() => navigate("/games/art/drawing-info")}
                  className="mt-auto flex items-center justify-center gap-3 w-full py-4 bg-pink-500 text-white text-lg font-black rounded-2xl shadow-[0_6px_0_0_#9d174d] active:translate-y-1 active:shadow-none transition-all uppercase"
                >
                  DRAW <PenTool size={20} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtStudioInfo;