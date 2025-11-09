import { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { DimensionInput } from './components/DimensionInput';
import { ClosetPreview3D } from './components/ClosetPreview3D';
import { ClosetImage, UploadStep } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<UploadStep>('upload');
  const [images, setImages] = useState<ClosetImage[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImagesUploaded = (uploadedImages: ClosetImage[]) => {
    setImages(uploadedImages);
  };

  const handleDimensionsSet = (dimensions: any) => {
    const updatedImages = [...images];
    updatedImages[currentImageIndex] = {
      ...updatedImages[currentImageIndex],
      dimensions,
    };
    setImages(updatedImages);
  };

  const proceedToMeasurement = () => {
    if (images.length > 0) {
      setCurrentStep('measure');
    }
  };

  const proceedToPreview = () => {
    setCurrentStep('preview');
  };

  const resetApp = () => {
    setCurrentStep('upload');
    setImages([]);
    setCurrentImageIndex(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Shelfie Designer</h1>
              <p className="text-sm text-gray-600 mt-1">Custom Closet Design Tool</p>
            </div>
            {currentStep !== 'upload' && (
              <button
                onClick={resetApp}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                Start Over
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Progress indicator */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-center space-x-4">
          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold
                ${currentStep === 'upload' ? 'bg-blue-600 text-white' : 'bg-green-500 text-white'}`}
            >
              1
            </div>
            <span className="ml-2 font-medium text-gray-700">Upload</span>
          </div>

          <div className="w-16 h-1 bg-gray-300">
            <div
              className={`h-full transition-all duration-300 ${
                currentStep !== 'upload' ? 'bg-green-500 w-full' : 'bg-gray-300 w-0'
              }`}
            />
          </div>

          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold
                ${
                  currentStep === 'measure'
                    ? 'bg-blue-600 text-white'
                    : currentStep === 'preview'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
            >
              2
            </div>
            <span className="ml-2 font-medium text-gray-700">Measure</span>
          </div>

          <div className="w-16 h-1 bg-gray-300">
            <div
              className={`h-full transition-all duration-300 ${
                currentStep === 'preview' ? 'bg-green-500 w-full' : 'bg-gray-300 w-0'
              }`}
            />
          </div>

          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold
                ${currentStep === 'preview' ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}`}
            >
              3
            </div>
            <span className="ml-2 font-medium text-gray-700">Preview 3D</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="pb-12">
        {currentStep === 'upload' && (
          <div>
            <ImageUpload onImagesUploaded={handleImagesUploaded} existingImages={images} />
            {images.length > 0 && (
              <div className="max-w-4xl mx-auto px-6 mt-6">
                <button
                  onClick={proceedToMeasurement}
                  className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-lg
                           hover:bg-blue-700 transition-colors"
                >
                  Continue to Measurements
                </button>
              </div>
            )}
          </div>
        )}

        {currentStep === 'measure' && images[currentImageIndex] && (
          <DimensionInput
            image={images[currentImageIndex]}
            onDimensionsSet={handleDimensionsSet}
            onNext={proceedToPreview}
          />
        )}

        {currentStep === 'preview' && images[currentImageIndex]?.dimensions && (
          <ClosetPreview3D
            dimensions={images[currentImageIndex].dimensions!}
            imageUrl={images[currentImageIndex].preview}
          />
        )}
      </main>
    </div>
  );
}

export default App;
