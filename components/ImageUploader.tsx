
import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon } from './icons';

type ImageData = {
  base64: string;
  mimeType: string;
};

interface ImageUploaderProps {
  id: string;
  label: string;
  onImageUpload: (imageData: ImageData | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ id, label, onImageUpload }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
          alert('Please upload a valid image file.');
          return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        if (base64String) {
          const imageData = { base64: base64String, mimeType: file.type };
          onImageUpload(imageData);
          setImagePreview(reader.result as string);
        } else {
          onImageUpload(null);
          setImagePreview(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold text-slate-700">{label}</h3>
      <div 
        className="relative border-2 border-dashed border-slate-300 rounded-lg p-4 h-64 flex justify-center items-center text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-300"
        onClick={handleClick}
      >
        <input
          id={id}
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        {imagePreview ? (
          <img src={imagePreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-md" />
        ) : (
          <div className="text-slate-500">
            <UploadIcon className="w-10 h-10 mx-auto mb-2 text-slate-400" />
            <p className="font-semibold">Click to upload</p>
            <p className="text-sm">PNG, JPG, WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
};
