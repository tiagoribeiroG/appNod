declare module 'react';
declare module 'react-dom/client';
declare module 'zustand';
declare module '@vitejs/plugin-react';
declare module 'vite';
declare module 'tailwindcss';
declare module 'framer-motion';
declare module 'lucide-react';

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

interface ElectronAPI {
  scanDirectory?: (dirPath: string, options?: any) => Promise<any[]>;
  onScanProgress?: (cb: (...args: any[]) => void) => void;
  calculateHash?: (filePath: string) => Promise<string | null>;
  moveToTrash?: (filePath: string) => Promise<boolean>;
}

interface Window {
  electronAPI?: ElectronAPI;
}
