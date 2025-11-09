export interface ClosetImage {
  id: string;
  file: File;
  preview: string;
  dimensions?: ClosetDimensions;
  measurementPoints?: MeasurementPoint[];
}

export interface ClosetDimensions {
  width: number;
  height: number;
  depth: number;
  unit: 'inches' | 'feet' | 'cm' | 'meters';
}

export interface MeasurementPoint {
  x: number;
  y: number;
  label: string;
  value?: number;
}

export interface Wall {
  name: string;
  width: number;
  height: number;
}

export type UploadStep = 'upload' | 'measure' | 'preview';
