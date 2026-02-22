import React, { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { PreferencesForm, PreferencesState } from './components/PreferencesForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { getFashionRecommendations, StyleRecommendation } from './services/gemini';
import { Sparkles, Loader2, Scissors } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<PreferencesState>({
    occasion: '',
    style: '',
    season: '',
    notes: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StyleRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      let base64Data: string | undefined;
      let mimeType: string | undefined;

      if (imageFile && imagePreview) {
        base64Data = imagePreview.split(',')[1];
        mimeType = imageFile.type;
      }

      const recommendations = await getFashionRecommendations(preferences, base64Data, mimeType);
      setResult(recommendations);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to generate recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = preferences.occasion || preferences.style || preferences.season || imageFile;

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-gray-900 font-sans selection:bg-black selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scissors className="text-black" size={24} />
            <h1 className="text-xl font-serif font-bold tracking-tight">StyleSense</h1>
          </div>
          <div className="text-xs font-medium uppercase tracking-widest text-gray-400">
            AI Stylist
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-serif font-medium mb-6">Your Canvas</h2>
              
              <div className="space-y-8">
                <ImageUpload 
                  imagePreview={imagePreview} 
                  onImageSelect={handleImageSelect} 
                  onClearImage={handleClearImage} 
                />
                
                <div className="h-px bg-gray-100 w-full" />
                
                <PreferencesForm 
                  preferences={preferences} 
                  onChange={setPreferences} 
                />

                <button
                  onClick={handleGenerate}
                  disabled={loading || !isFormValid}
                  className="w-full bg-black text-white rounded-xl py-4 px-6 font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Analyzing Style...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Generate Recommendations
                    </>
                  )}
                </button>

                {error && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-gray-400 space-y-4"
                >
                  <Loader2 className="animate-spin" size={48} />
                  <p className="font-serif text-lg">Curating your perfect look...</p>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ResultsDisplay result={result} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-3xl p-8 text-center"
                >
                  <div className="bg-gray-100 p-4 rounded-full mb-4">
                    <Sparkles size={32} className="text-gray-300" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-gray-600 mb-2">Ready to style</h3>
                  <p className="max-w-sm text-sm">
                    Upload an item you want to style or simply set your preferences to get personalized fashion recommendations.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>
    </div>
  );
}
