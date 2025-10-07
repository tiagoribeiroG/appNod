import { useCallback, useEffect, useState } from 'react';
import { useFilesStore } from '@/stores/filesStore';

type ScanOptions = { extensions?: string[] };

export const useFileScanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const setFiles = useFilesStore((s: any) => s.setFiles);

  useEffect(() => {
    const handler = (_event: any, count: number) => {
      setProgress(typeof count === 'number' ? count : 0);
    };
    if (window && window.electronAPI && typeof window.electronAPI.onScanProgress === 'function') {
      window.electronAPI.onScanProgress(handler);
    }

    return () => {
      // If we expose off in preload later, remove handler here.
    };
  }, []);

  const scanDirectory = useCallback(async (dirPath: string, options: ScanOptions = {}) => {
    setIsScanning(true);
    setProgress(0);
    try {
      const files = await (window as any).electronAPI.scanDirectory(dirPath, options || {});
      setFiles(files || []);
      return files;
    } finally {
      setIsScanning(false);
    }
  }, [setFiles]);

  return { scanDirectory, isScanning, progress };
};
