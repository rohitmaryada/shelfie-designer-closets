import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { ClosetImage } from '../types';

interface ImageUploadProps {
  onImagesUploaded: (images: ClosetImage[]) => void;
  existingImages: ClosetImage[];
}

export const ImageUpload = ({ onImagesUploaded, existingImages }: ImageUploadProps) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newImages: ClosetImage[] = acceptedFiles.map(file => ({
      id: `${Date.now()}-${file.name}`,
      file,
      preview: URL.createObjectURL(file),
    }));

    onImagesUploaded([...existingImages, ...newImages]);
  }, [existingImages, onImagesUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: true,
  });

  const removeImage = (id: string) => {
    const updatedImages = existingImages.filter(img => img.id !== id);
    onImagesUploaded(updatedImages);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
          transition-colors duration-200
          ${isDragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400 bg-white'
          }
        `}
      >
        <input {...getInputProps()} />
        <div className="space-y-4">
          <svg
            className="mx-auto h-16 w-16 text-gray-400"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path
              d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {isDragActive ? (
            <p className="text-lg text-blue-600 font-medium">
              Drop your closet photos here
            </p>
          ) : (
            <div>
              <p className="text-lg text-gray-700 font-medium">
                Drag & drop your closet photos here
              </p>
              <p className="text-sm text-gray-500 mt-2">
                or click to select files
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Supports JPG, PNG, WEBP (Multiple photos recommended for better 3D reconstruction)
              </p>
            </div>
          )}
        </div>
      </div>

      {existingImages.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Uploaded Photos ({existingImages.length})
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {existingImages.map((image) => (
              <div key={image.id} className="relative group">
                <img
                  src={image.preview}
                  alt="Closet preview"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
                <button
                  onClick={() => removeImage(image.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2
                           opacity-0 group-hover:opacity-100 transition-opacity duration-200
                           hover:bg-red-600"
                  aria-label="Remove image"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                {image.dimensions && (
                  <div className="absolute bottom-2 left-2 bg-black bg-opacity-60 text-white
                                text-xs px-2 py-1 rounded">
                    {image.dimensions.width} × {image.dimensions.height} × {image.dimensions.depth} {image.dimensions.unit}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
