
import React from 'react';
import { DownloadIcon, ErrorIcon, PhotoIcon } from './icons';

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  generatedImage: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center">
    <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="mt-4 text-lg font-semibold text-slate-700">Generating your new look...</p>
    <p className="text-slate-500">This may take a moment. The AI is working its magic!</p>
  </div>
);

const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center h-full text-center text-red-600 bg-red-50 p-6 rounded-lg">
    <ErrorIcon className="w-12 h-12 mb-3"/>
    <p className="font-bold">An Error Occurred</p>
    <p className="text-sm">{message}</p>
  </div>
);

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
    <PhotoIcon className="w-20 h-20 mb-4 text-slate-300" />
    <h3 className="text-xl font-bold text-slate-700">Your Virtual Try-On</h3>
    <p>The generated image will appear here once you upload your photos and click "Generate".</p>
  </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, generatedImage }) => {
  return (
    <div className="w-full h-full min-h-[400px] flex flex-col justify-center items-center space-y-4">
      <h2 className="text-2xl font-bold text-slate-700 border-b pb-3 w-full text-center mb-4">Result</h2>
      <div className="w-full h-full flex-grow flex items-center justify-center">
        {isLoading && <LoadingSpinner />}
        {!isLoading && error && <ErrorMessage message={error} />}
        {!isLoading && !error && !generatedImage && <Placeholder />}
        {!isLoading && !error && generatedImage && (
          <div className="w-full text-center space-y-4">
            <img src={generatedImage} alt="Generated try-on" className="max-w-full max-h-[500px] object-contain mx-auto rounded-lg shadow-xl" />
            <a
              href={generatedImage}
              download="virtual-try-on.jpg"
              className="inline-flex items-center justify-center bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <DownloadIcon className="w-5 h-5 mr-2" />
              Download Image
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
