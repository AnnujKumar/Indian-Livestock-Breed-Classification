import { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, UploadCloud, CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Identify() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
      setError(null);
    }
  };

  const onUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await axios.post('http://127.0.0.1:8000/predict', formData);
      setResult(res.data);
    } catch (e) {
      setError("Failed to reach the AI engine. Is Uvicorn running?");
    } finally {
      setLoading(false);
    }
  };

  // Helper to determine color based on AI confidence
  const getConfidenceStyle = (confidenceStr) => {
    if (!confidenceStr) return "bg-emerald-100 text-emerald-800 border-emerald-200";
    const score = parseFloat(confidenceStr);
    if (score >= 80) return "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (score >= 50) return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-red-100 text-red-800 border-red-200";
  };

  return (
    <div className="relative min-h-screen bg-zinc-50 text-zinc-950 overflow-hidden font-sans flex flex-col items-center py-20 px-4">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_50%,rgba(16,185,129,0.08),transparent)]" />
      <div className="absolute inset-0 -z-10 bg-[grid-zinc-200/[0.2]] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />

      {/* NAVIGATION */}
      <div className="w-full max-w-2xl mb-8">
        <Link to="/" className="inline-flex items-center text-sm font-semibold text-zinc-500 hover:text-emerald-600 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Link>
      </div>

      {/* MAIN CARD */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-2xl bg-white border border-zinc-200 rounded-[2.5rem] shadow-2xl shadow-zinc-200/50 p-8 md:p-12"
      >
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black tracking-tight text-zinc-900 mb-3">Livestock Analyzer</h2>
          <p className="text-zinc-500 font-medium text-lg">Upload a clear photo to detect the breed.</p>
        </div>

        <div className="space-y-8">
          
          {/* UPLOAD ZONE */}
          <label className="group relative block w-full aspect-[16/9] cursor-pointer rounded-[2rem] border-2 border-dashed border-zinc-300 hover:border-emerald-500 hover:bg-emerald-50/50 transition-all duration-300 overflow-hidden">
            <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
            
            <AnimatePresence mode="wait">
              {preview ? (
                <motion.img 
                  key="image"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  src={preview} 
                  className="w-full h-full object-cover" 
                  alt="Cattle Preview" 
                />
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-zinc-400 group-hover:text-emerald-600 transition-colors"
                >
                  <UploadCloud className="mb-4 h-12 w-12 group-hover:scale-110 transition-transform duration-300" />
                  <p className="font-bold text-lg">Click or drag image here</p>
                  <p className="text-sm font-medium mt-1 opacity-70">Supports JPG, PNG (Max 5MB)</p>
                </motion.div>
              )}
            </AnimatePresence>
          </label>

          {/* ACTION BUTTON */}
          <Button 
            disabled={!file || loading} 
            className="w-full h-16 text-xl font-bold rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white shadow-xl hover:shadow-emerald-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onUpload}
          >
            {loading ? <Loader2 className="animate-spin mr-3 h-6 w-6" /> : null}
            {loading ? "Analyzing Image..." : "Run AI Prediction"}
          </Button>

          {/* ERROR ALERT */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-600 font-medium">
                  <AlertTriangle className="mr-3 h-5 w-5" /> {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* RESULTS PANEL */}
          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="pt-6 border-t border-zinc-100"
              >
                <div className={`p-8 rounded-[2rem] border ${getConfidenceStyle(result.confidence)} transition-colors duration-500`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="h-5 w-5 opacity-80" />
                        <p className="text-sm font-bold uppercase tracking-widest opacity-80">Analysis Complete</p>
                      </div>
                      <h3 className="text-5xl font-black tracking-tight">{result.breed_name}</h3>
                    </div>
                    
                    <div className="text-right bg-white/50 backdrop-blur-sm px-4 py-3 rounded-2xl">
                      <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">Confidence</p>
                      <p className="text-3xl font-black">{result.confidence}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </motion.div>
    </div>
  );
}