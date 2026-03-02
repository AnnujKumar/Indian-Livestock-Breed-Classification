import { useState } from 'react';
import axios from 'axios';
import { Upload, Camera, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CattleIdentifier = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const identifyBreed = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      // Replace with your Render/HuggingFace URL
      const response = await axios.post('http://localhost:8000/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data);
    } catch (err) {
      setError("Failed to connect to the AI server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6 flex items-center justify-center font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-white"
      >
        <div className="p-8">
          <h1 className="text-3xl font-bold text-emerald-900 mb-2 flex items-center gap-2">
            <Camera className="text-emerald-600" /> CattleID AI
          </h1>
          <p className="text-emerald-700/70 mb-8">Identify Indian livestock breeds instantly using Deep Learning.</p>

          {/* Upload Area */}
          <div className="relative group">
            <input 
              type="file" 
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              accept="image/*"
            />
            <div className={`border-2 border-dashed rounded-2xl p-10 transition-all duration-300 flex flex-col items-center 
              ${preview ? 'border-emerald-500 bg-emerald-50' : 'border-emerald-200 group-hover:border-emerald-400'}`}>
              
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-xl shadow-md" />
              ) : (
                <>
                  <Upload className="w-12 h-12 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-emerald-600 font-medium">Click or drag image to upload</p>
                  <p className="text-xs text-emerald-400 mt-2">JPG, PNG up to 5MB</p>
                </>
              )}
            </div>
          </div>

          <button
            onClick={identifyBreed}
            disabled={!file || loading}
            className={`w-full mt-6 py-4 rounded-xl font-bold text-white shadow-lg transition-all
              ${!file || loading ? 'bg-emerald-300 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 active:scale-95'}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin" /> Analyzing Breed...
              </span>
            ) : "Identify Breed"}
          </button>

          {/* Results Section */}
          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-8 p-6 bg-emerald-900 text-white rounded-2xl shadow-inner"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-emerald-300 text-sm uppercase tracking-widest font-bold">Prediction Result</span>
                  <CheckCircle className="text-emerald-400 w-5 h-5" />
                </div>
                <div className="flex justify-between items-end">
                  <h2 className="text-4xl font-black italic">{result.breed_name || "Gir"}</h2>
                  <div className="text-right">
                    <p className="text-emerald-300 text-xs">Confidence</p>
                    <p className="text-2xl font-mono">{result.confidence || "98.2%"}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 text-sm border border-red-100">
              <AlertCircle className="w-4 h-4" /> {error}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default CattleIdentifier;