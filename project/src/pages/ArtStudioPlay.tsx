import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
//import { ReactSketchCanvas, ReactSketchCanvasRef } from "react-sketch-canvas";
import { ReactSketchCanvas } from "react-sketch-canvas";
import type { ReactSketchCanvasRef } from "react-sketch-canvas";
import { 
  ArrowLeft, 
  Trash2, 
  Undo2, 
  Sparkles, 
  CheckCircle,
  Type,
  Hash,
  Pencil
} from "lucide-react";
import Navbar from "../components/Navbar";

const ART_LABELS = {
  alphabets: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"],
  digits: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
};

const ArtStudioPlay = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<ReactSketchCanvasRef>(null);

  // --- STATE ---
  const [category, setCategory] = useState<"alphabets" | "digits">("alphabets");
  const [currentTarget, setCurrentTarget] = useState("A");
  const [strokeColor, setStrokeColor] = useState("#8B5CF6");
  const [strokeWidth, setStrokeWidth] = useState(6);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<{ label: string; score: number } | null>(null);

  // --- LOGIC ---
  const getRandomChallenge = (cat: "alphabets" | "digits") => {
    const list = ART_LABELS[cat];
    const random = list[Math.floor(Math.random() * list.length)];
    setCurrentTarget(random);
    setPrediction(null);
    canvasRef.current?.clearCanvas();
  };

  const handleCheckArt = async () => {
    if (!canvasRef.current) return;
    
    setIsAnalyzing(true);
    
    try {
      // Export as Base64 Image
      const image = await canvasRef.current.exportImage("png");
      console.log("Ready for CNN:", image);

      // Simulated AI Logic (Replace with fetch to your FastAPI)
      setTimeout(() => {
        setIsAnalyzing(false);
        setPrediction({ label: currentTarget, score: 96 });
      }, 2000);
    } catch (error) {
      console.error("Export failed", error);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9FF] flex flex-col font-sans overflow-x-hidden">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-6 md:py-25">
        
        {/* HEADER: Category Toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <button 
            onClick={() => navigate("/games/art-info")}
            className="bg-white px-6 py-3 rounded-2xl shadow-md text-slate-700 flex items-center gap-2 font-black uppercase text-xs border-b-4 border-slate-200"
          >
            <ArrowLeft size={18} /> Exit Studio
          </button>

          <div className="flex bg-white p-1.5 rounded-[2rem] shadow-inner border-2 border-slate-100">
            <button 
              onClick={() => { setCategory("alphabets"); getRandomChallenge("alphabets"); }}
              className={`px-8 py-2.5 rounded-full font-black text-xs uppercase flex items-center gap-2 transition-all ${category === 'alphabets' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400'}`}
            >
              <Type size={16} /> Letters
            </button>
            <button 
              onClick={() => { setCategory("digits"); getRandomChallenge("digits"); }}
              className={`px-8 py-2.5 rounded-full font-black text-xs uppercase flex items-center gap-2 transition-all ${category === 'digits' ? 'bg-blue-500 text-white shadow-lg' : 'text-slate-400'}`}
            >
              <Hash size={16} /> Numbers
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: Task & Feedback */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white rounded-[3rem] p-10 shadow-2xl border-b-[12px] border-slate-100 flex flex-col items-center">
              <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest mb-2">Draw This!</p>
              <h1 className="text-[10rem] font-black text-purple-600 leading-none mb-4 italic tracking-tighter">
                {currentTarget}
              </h1>
              <button 
                onClick={() => getRandomChallenge(category)}
                className="bg-slate-50 px-4 py-2 rounded-xl text-[10px] font-black text-purple-400 uppercase hover:bg-purple-50 transition-colors"
              >
                Get New Task
              </button>
            </div>

            {prediction && (
              <div className="bg-green-500 rounded-[2.5rem] p-6 text-white shadow-xl border-b-[8px] border-green-700 animate-in fade-in zoom-in duration-300">
                <div className="flex items-center gap-4">
                  <CheckCircle size={40} className="shrink-0" />
                  <div>
                    <p className="font-black text-2xl italic tracking-tighter">AI Match: {prediction.score}%</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">You are a Pro Artist!</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Sketch Board */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="bg-white rounded-[3rem] p-6 shadow-2xl border-b-[12px] border-pink-500 relative">
              
              {/* TOOLBOX */}
              <div className="flex items-center justify-between mb-6 px-2">
                <div className="flex items-center gap-3">
                  <div className="flex bg-slate-50 p-2 rounded-2xl gap-3 border border-slate-100">
                    <button onClick={() => { setStrokeColor("#8B5CF6"); setStrokeWidth(6); }} className={`w-10 h-10 rounded-xl bg-purple-500 border-4 ${strokeColor === '#8B5CF6' ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-40 hover:opacity-100'}`} />
                    <button onClick={() => { setStrokeColor("#EC4899"); setStrokeWidth(10); }} className={`w-10 h-10 rounded-xl bg-pink-500 border-4 ${strokeColor === '#EC4899' ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-40 hover:opacity-100'}`} />
                    <button onClick={() => { setStrokeColor("#3B82F6"); setStrokeWidth(14); }} className={`w-10 h-10 rounded-xl bg-blue-500 border-4 ${strokeColor === '#3B82F6' ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-40 hover:opacity-100'}`} />
                  </div>
                  <Pencil className="text-slate-200 hidden md:block" size={24} />
                </div>

                <div className="flex gap-3">
                  <button onClick={() => canvasRef.current?.undo()} className="p-4 bg-slate-100 rounded-2xl text-slate-600 hover:bg-slate-200 transition-all"><Undo2 size={20}/></button>
                  <button onClick={() => canvasRef.current?.clearCanvas()} className="p-4 bg-red-50 rounded-2xl text-red-500 hover:bg-red-100 transition-all"><Trash2 size={20}/></button>
                </div>
              </div>

              {/* DRAWING SURFACE */}
              <div className="relative rounded-[2rem] overflow-hidden border-4 border-dashed border-slate-100 bg-slate-50 h-[300px]">
                <ReactSketchCanvas
                  ref={canvasRef}
                  strokeColor={strokeColor}
                  strokeWidth={strokeWidth}
                  canvasColor="transparent"
                  style={{ width: "100%", height: "100%" }}
                />

                {isAnalyzing && (
                  <div className="absolute inset-0 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center z-20">
                    <div className="w-16 h-16 border-t-4 border-pink-500 border-solid rounded-full animate-spin mb-4" />
                    <p className="font-black text-pink-500 uppercase tracking-widest animate-pulse">AI is Scanning...</p>
                  </div>
                )}
              </div>

              <button 
                onClick={handleCheckArt}
                disabled={isAnalyzing}
                className="mt-6 w-full py-5 bg-pink-500 text-white rounded-[2rem] font-black shadow-[0_8px_0_0_#9d174d] active:translate-y-2 active:shadow-none transition-all uppercase text-xl tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isAnalyzing ? "Scanning..." : "Check My Drawing!"} <Sparkles size={24} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtStudioPlay;