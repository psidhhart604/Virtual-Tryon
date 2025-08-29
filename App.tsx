
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { generateTryOnImage } from './services/geminiService';
import { ImageIcon, SparklesIcon } from './components/icons';

type ImageData = {
  base64: string;
  mimeType: string;
};

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<ImageData | null>(null);
  const [clothingImage, setClothingImage] = useState<ImageData | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!personImage || !clothingImage) {
      setError("Please upload both a person and a clothing image.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateTryOnImage(personImage, clothingImage);
      if (result) {
        setGeneratedImage(`data:image/jpeg;base64,${result}`);
      } else {
        setError("The model could not generate an image. Please try again with different images.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred. Please check the console and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [personImage, clothingImage]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Controls */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-slate-700 border-b pb-3 flex items-center">
              <ImageIcon className="w-6 h-6 mr-3 text-indigo-500" />
              Upload Your Images
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageUploader
                id="person-uploader"
                label="Upload Person"
                onImageUpload={setPersonImage}
              />
              <ImageUploader
                id="clothing-uploader"
                label="Upload Clothing"
                onImageUpload={setClothingImage}
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={!personImage || !clothingImage || isLoading}
              className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-all duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <SparklesIcon className="w-5 h-5 mr-2" />
              {isLoading ? 'Generating...' : 'Generate Try-On'}
            </button>
          </div>

          {/* Right Column: Result */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 h-full">
            <ResultDisplay
              isLoading={isLoading}
              error={error}
              generatedImage={generatedImage}
            />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
