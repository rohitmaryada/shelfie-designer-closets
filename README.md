# Shelfie Designer - Custom Closet Design Application

A modern web application for designing custom closets with an intuitive 3D visualization interface.

## Features (Step 1)

### 1. Image Upload
- Drag-and-drop or click-to-upload interface
- Support for multiple photos (JPG, PNG, WEBP)
- Multiple angle support for better 3D reconstruction
- Image preview with removal capability

### 2. User-Friendly Dimension Input
- **Manual Input**: Direct entry of width, height, and depth measurements
- **Interactive Measurement**: Click on the uploaded image to mark measurement points
- Visual feedback with measurement lines and points overlaid on photos
- Support for multiple units: feet, inches, meters, centimeters
- Real-time validation and feedback

### 3. 3D Visualization
- Interactive 3D preview of closet space
- Built with Three.js and React Three Fiber
- Orbit controls for rotation, pan, and zoom
- Optional texture mapping from uploaded photos
- Grid overlay for spatial reference
- Real-time dimension display

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **3D Graphics**: Three.js via React Three Fiber
- **3D Helpers**: @react-three/drei
- **UI Styling**: Tailwind CSS
- **Image Handling**: react-dropzone

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── ImageUpload.tsx        # Drag-and-drop image upload component
│   ├── DimensionInput.tsx     # Interactive dimension measurement interface
│   └── ClosetPreview3D.tsx    # 3D visualization component
├── types/
│   └── index.ts               # TypeScript type definitions
├── App.tsx                    # Main application component
└── index.css                  # Global styles with Tailwind
```

## Usage Flow

1. **Upload Photos**: Upload one or more photos of your closet space
2. **Set Dimensions**:
   - Click "Measure" to mark points on the image, OR
   - Manually enter dimensions in the input fields
3. **View 3D Preview**: Explore your closet in an interactive 3D environment

## Key Components

### ImageUpload
Handles multi-file uploads with drag-and-drop support and image previews.

### DimensionInput
Provides two methods for capturing closet dimensions:
- Interactive point-and-click on uploaded images
- Manual numeric input with unit selection

Features a canvas overlay for marking measurement points visually.

### ClosetPreview3D
Renders a 3D box model of the closet with:
- All six walls (back, left, right, floor, ceiling, front open)
- Optional texture from uploaded photo on back wall
- Interactive camera controls
- Measurement display overlay

## Future Enhancements

- AI-powered dimension estimation from photos
- Advanced 3D reconstruction from multiple angles
- Shelf and hanging rod placement
- Material and finish selection
- Cost estimation
- Export designs to PDF/3D formats
- Save/load project functionality

## Development

This project uses:
- ESLint for code quality
- TypeScript for type safety
- Vite's fast HMR for development
