import React, { useCallback } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  imagePreview: string | null;
  onImageSelect: (file: File) => void;
  onClearImage: () => void;
}

export function ImageUpload({ imagePreview, onImageSelect, onClearImage }: ImageUploadProps) {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.type.startsWith('image/')) {
          onImageSelect(file);
        }
      }
    },
    [onImageSelect]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        const file = e.target.files[0];
        if (file.type.startsWith('image/')) {
          onImageSelect(file);
        }
      }
    },
    [onImageSelect]
  );

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2 uppercase tracking-wider">
        Inspiration Image (Optional)
      </label>
      
      {imagePreview ? (
        <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 aspect-video md:aspect-square flex items-center justify-center group">
          <img src={imagePreview} alt="Preview" className="max-h-full max-w-full object-contain" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
              onClick={onClearImage}
              className="bg-white text-black rounded-full p-2 hover:bg-gray-100 transition-colors"
              title="Remove image"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer group relative aspect-video md:aspect-square flex flex-col items-center justify-center"
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="bg-gray-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
            <Upload className="text-gray-500" size={24} />
          </div>
          <p className="text-sm font-medium text-gray-900 mb-1">Click or drag image to upload</p>
          <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF (max. 5MB)</p>
        </div>
      )}
    </div>
  );
}
