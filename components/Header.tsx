
import React from 'react';
import { ShirtIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <ShirtIcon className="w-10 h-10 text-indigo-600 mr-3" />
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">Virtual Try-On AI</h1>
          <p className="text-slate-500">Visualize your new look with Gemini</p>
        </div>
      </div>
    </header>
  );
};
