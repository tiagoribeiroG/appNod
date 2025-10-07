import React, { useState, ChangeEvent } from 'react';
import Titlebar from './components/layout/Titlebar';
import Sidebar from './components/layout/Sidebar';
import DriveSelector from './components/scanner/DriveSelector';
import DuplicatesPanel from './components/duplicates/DuplicatesPanel';
import { useFileScanner } from './hooks/useFileScanner';
import { useFilesStore } from './stores/filesStore';

interface FileInfo {
  path: string;
  name: string;
  size: number;
}

export default function App() {
  const [active, setActive] = useState('Scanner');
  const [scanPath, setScanPath] = useState('C:\\');
  const { scanDirectory, isScanning, progress } = useFileScanner();
  const { files } = useFilesStore();

  const handlePathChange = (e: { target: { value: string } }) => {
    setScanPath(e.target.value);
  };

  const onScan = async (): Promise<void> => {
    try {
      await scanDirectory(scanPath, { 
        extensions: ['.mp4', '.mkv', '.jpg', '.png']
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text-primary font-sans">
      <Titlebar />
      
      <div className="flex">
        <Sidebar active={active} onSelect={setActive} />

        <div className="flex-1 p-6">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-3">
                <input 
                  value={scanPath}
                  onChange={handlePathChange}
                  className="px-3 py-2 rounded bg-dark-surface w-full"
                  placeholder="Enter path to scan..."
                />
                <button 
                  onClick={onScan}
                  disabled={isScanning}
                  className="px-4 py-2 bg-dark-accent rounded hover:bg-dark-accent/90 disabled:opacity-50"
                >
                  {isScanning ? 'Scanning...' : 'Scan'}
                </button>
              </div>

              {isScanning && (
                <div className="mb-4 text-sm text-dark-text-secondary">
                  Progress: {progress}
                </div>
              )}

              <div className="p-3 bg-dark-surface rounded">
                <h3 className="font-semibold mb-2">Results ({files?.length ?? 0})</h3>
                <div className="grid grid-cols-3 gap-3">
                  {files?.map((file: FileInfo) => (
                    <div key={file.path} className="p-3 bg-dark-elevated rounded hover:bg-dark-elevated/90">
                      <div className="font-medium truncate">{file.name}</div>
                      <div className="text-xs text-dark-text-secondary truncate">{file.path}</div>
                      <div className="text-xs text-dark-text-secondary mt-1">
                        {(file.size / 1024 / 1024).toFixed(1)} MB
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <DriveSelector onSelect={setScanPath} />
              <div className="h-4" />
              <DuplicatesPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
