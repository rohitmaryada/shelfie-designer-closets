import { useState, useRef, useEffect } from 'react';
import { ClosetImage, ClosetDimensions, MeasurementPoint } from '../types';

interface DimensionInputProps {
  image: ClosetImage;
  onDimensionsSet: (dimensions: ClosetDimensions) => void;
  onNext: () => void;
}

export const DimensionInput = ({ image, onDimensionsSet, onNext }: DimensionInputProps) => {
  const [dimensions, setDimensions] = useState<ClosetDimensions>({
    width: 0,
    height: 0,
    depth: 0,
    unit: 'feet',
  });

  const [measurementPoints, setMeasurementPoints] = useState<MeasurementPoint[]>([]);
  const [currentMeasurement, setCurrentMeasurement] = useState<'width' | 'height' | 'depth' | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const img = imgRef.current;

      if (ctx) {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        // Draw measurement points
        measurementPoints.forEach((point, index) => {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 8, 0, 2 * Math.PI);
          ctx.fillStyle = '#3B82F6';
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Draw label
          ctx.fillStyle = '#1F2937';
          ctx.font = 'bold 14px Arial';
          ctx.fillText(point.label, point.x + 12, point.y - 8);

          // Draw lines between consecutive points
          if (index > 0 && measurementPoints[index - 1].label.charAt(0) === point.label.charAt(0)) {
            ctx.beginPath();
            ctx.moveTo(measurementPoints[index - 1].x, measurementPoints[index - 1].y);
            ctx.lineTo(point.x, point.y);
            ctx.strokeStyle = '#3B82F6';
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        });
      }
    }
  }, [measurementPoints]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!currentMeasurement || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const existingPoints = measurementPoints.filter(p => p.label.startsWith(currentMeasurement.charAt(0).toUpperCase()));

    if (existingPoints.length < 2) {
      const pointLabel = `${currentMeasurement.charAt(0).toUpperCase()}${existingPoints.length + 1}`;
      setMeasurementPoints([...measurementPoints, { x, y, label: pointLabel }]);

      if (existingPoints.length === 1) {
        // Two points marked, prompt for measurement
        setCurrentMeasurement(null);
      }
    }
  };

  const handleDimensionChange = (field: keyof Omit<ClosetDimensions, 'unit'>, value: string) => {
    const numValue = parseFloat(value) || 0;
    const updated = { ...dimensions, [field]: numValue };
    setDimensions(updated);
  };

  const handleSubmit = () => {
    if (dimensions.width > 0 && dimensions.height > 0 && dimensions.depth > 0) {
      onDimensionsSet(dimensions);
      onNext();
    }
  };

  const startMeasurement = (type: 'width' | 'height' | 'depth') => {
    // Clear existing points for this measurement
    const filtered = measurementPoints.filter(p => !p.label.startsWith(type.charAt(0).toUpperCase()));
    setMeasurementPoints(filtered);
    setCurrentMeasurement(type);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Measure Your Closet</h2>
        <p className="text-gray-600">
          Click on the image to mark measurement points, or enter dimensions manually below
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image with measurement overlay */}
        <div className="relative">
          <div className="sticky top-4">
            <div className="relative border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-100">
              <img
                ref={imgRef}
                src={image.preview}
                alt="Closet to measure"
                className="w-full h-auto"
                onLoad={() => {
                  if (imgRef.current && canvasRef.current) {
                    canvasRef.current.width = imgRef.current.width;
                    canvasRef.current.height = imgRef.current.height;
                  }
                }}
              />
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="absolute top-0 left-0 w-full h-full cursor-crosshair"
                style={{ pointerEvents: currentMeasurement ? 'auto' : 'none' }}
              />
            </div>

            {currentMeasurement && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 font-medium">
                  Click two points to mark the {currentMeasurement}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Dimension input form */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Manual Input</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Width
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={dimensions.width || ''}
                    onChange={(e) => handleDimensionChange('width', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2
                             focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.0"
                  />
                  <button
                    onClick={() => startMeasurement('width')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600
                             transition-colors"
                  >
                    Measure
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Height
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={dimensions.height || ''}
                    onChange={(e) => handleDimensionChange('height', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2
                             focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.0"
                  />
                  <button
                    onClick={() => startMeasurement('height')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600
                             transition-colors"
                  >
                    Measure
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Depth
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={dimensions.depth || ''}
                    onChange={(e) => handleDimensionChange('depth', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2
                             focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.0"
                  />
                  <button
                    onClick={() => startMeasurement('depth')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600
                             transition-colors"
                  >
                    Measure
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unit
                </label>
                <select
                  value={dimensions.unit}
                  onChange={(e) => setDimensions({ ...dimensions, unit: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2
                           focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="feet">Feet</option>
                  <option value="inches">Inches</option>
                  <option value="meters">Meters</option>
                  <option value="cm">Centimeters</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Tips for accurate measurements:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Use the "Measure" button to mark points on the image</li>
              <li>• Click two points to define each dimension</li>
              <li>• Enter the actual measurement in the input field</li>
              <li>• Multiple photos from different angles help create better 3D models</li>
            </ul>
          </div>

          <button
            onClick={handleSubmit}
            disabled={dimensions.width === 0 || dimensions.height === 0 || dimensions.depth === 0}
            className="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-lg
                     hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed
                     transition-colors"
          >
            Continue to 3D Preview
          </button>
        </div>
      </div>
    </div>
  );
};
