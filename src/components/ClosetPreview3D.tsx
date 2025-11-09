import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Grid, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { ClosetDimensions } from '../types';

interface ClosetPreview3DProps {
  dimensions: ClosetDimensions;
  imageUrl?: string;
}

interface ClosetBoxProps {
  dimensions: ClosetDimensions;
  imageUrl?: string;
}

const ClosetBox = ({ dimensions, imageUrl }: ClosetBoxProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  // Convert dimensions to meters for consistent 3D rendering
  const getMeters = (value: number, unit: string): number => {
    switch (unit) {
      case 'feet':
        return value * 0.3048;
      case 'inches':
        return value * 0.0254;
      case 'cm':
        return value * 0.01;
      case 'meters':
      default:
        return value;
    }
  };

  const width = getMeters(dimensions.width, dimensions.unit);
  const height = getMeters(dimensions.height, dimensions.unit);
  const depth = getMeters(dimensions.depth, dimensions.unit);

  // Load texture if image is provided
  if (imageUrl && !texture) {
    const loader = new THREE.TextureLoader();
    loader.load(imageUrl, (loadedTexture) => {
      setTexture(loadedTexture);
    });
  }

  useFrame(() => {
    if (meshRef.current) {
      // Subtle rotation animation
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group>
      {/* Back wall with optional texture */}
      <mesh position={[0, height / 2, -depth / 2]}>
        <boxGeometry args={[width, height, 0.05]} />
        <meshStandardMaterial
          color="#f5f5f5"
          map={texture}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Left wall */}
      <mesh position={[-width / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[depth, height, 0.05]} />
        <meshStandardMaterial color="#e8e8e8" side={THREE.DoubleSide} />
      </mesh>

      {/* Right wall */}
      <mesh position={[width / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[depth, height, 0.05]} />
        <meshStandardMaterial color="#e8e8e8" side={THREE.DoubleSide} />
      </mesh>

      {/* Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[width, depth, 0.05]} />
        <meshStandardMaterial color="#d0d0d0" side={THREE.DoubleSide} />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, height, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[width, depth, 0.05]} />
        <meshStandardMaterial color="#f0f0f0" side={THREE.DoubleSide} />
      </mesh>

      {/* Wireframe outline for better visibility */}
      <lineSegments ref={meshRef}>
        <edgesGeometry args={[new THREE.BoxGeometry(width, height, depth)]} />
        <lineBasicMaterial color="#3B82F6" linewidth={2} />
      </lineSegments>
    </group>
  );
};

export const ClosetPreview3D = ({ dimensions, imageUrl }: ClosetPreview3DProps) => {
  const [showGrid, setShowGrid] = useState(true);

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">3D Preview</h2>
        <p className="text-gray-600">
          Rotate and zoom to view your closet space from all angles
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="h-[600px] relative">
          <Canvas shadows>
            <PerspectiveCamera makeDefault position={[3, 2, 3]} />
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={1}
              maxDistance={10}
            />

            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight
              position={[5, 5, 5]}
              intensity={1}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <pointLight position={[-5, 5, -5]} intensity={0.5} />

            {/* Grid */}
            {showGrid && (
              <Grid
                args={[10, 10]}
                cellSize={0.5}
                cellThickness={0.5}
                cellColor="#6b7280"
                sectionSize={1}
                sectionThickness={1}
                sectionColor="#3b82f6"
                fadeDistance={25}
                fadeStrength={1}
                infiniteGrid={false}
              />
            )}

            {/* Closet 3D Model */}
            <ClosetBox dimensions={dimensions} imageUrl={imageUrl} />
          </Canvas>

          {/* Controls overlay */}
          <div className="absolute top-4 right-4 bg-white bg-opacity-90 p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-gray-800 mb-2">Controls</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Left click + drag: Rotate</li>
              <li>• Right click + drag: Pan</li>
              <li>• Scroll: Zoom</li>
            </ul>
            <label className="flex items-center mt-3 cursor-pointer">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm text-gray-700">Show grid</span>
            </label>
          </div>

          {/* Dimensions display */}
          <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-gray-800 mb-2">Dimensions</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <div>Width: {dimensions.width} {dimensions.unit}</div>
              <div>Height: {dimensions.height} {dimensions.unit}</div>
              <div>Depth: {dimensions.depth} {dimensions.unit}</div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">
                This is a basic 3D representation of your closet space.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Future updates will include shelving, hanging rods, and customization options.
              </p>
            </div>
            <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg
                             hover:bg-blue-700 transition-colors">
              Start Designing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
