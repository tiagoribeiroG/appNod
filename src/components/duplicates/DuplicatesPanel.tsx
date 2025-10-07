import React, { useState } from 'react';
import { useFilesStore } from '@/stores/filesStore';

export default function DuplicatesPanel() {
  const { files } = useFilesStore();
  const [groups, setGroups] = useState({} as Record<string,string[]>);
  const [isScanning, setIsScanning] = useState(false);

  const findDuplicates = async () => {
    setIsScanning(true);
    try {
      const map: Record<string,string[]> = {};
      for (const f of files) {
        try {
          const hash = await (window as any).electronAPI.calculateHash(f.path);
          if (!map[hash]) map[hash] = [];
          map[hash].push(f.path);
        } catch (e) {
          console.warn('hash error', e);
        }
      }
      // keep only groups with >1
      const dup: Record<string,string[]> = {};
      Object.entries(map).forEach(([k,v]) => { if (v.length>1) dup[k]=v; });
      setGroups(dup);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="p-3 bg-dark-surface rounded">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Duplicate Finder</h3>
        <button onClick={findDuplicates} className="px-3 py-1 bg-dark-accent rounded">{isScanning? 'Checking...':'Find duplicates'}</button>
      </div>

      {Object.keys(groups).length===0 ? (
        <div className="text-sm text-dark-text-secondary">No duplicates found yet.</div>
      ) : (
        <div className="flex flex-col gap-2">
          {Object.entries(groups).map(([h, arr]) => {
            const list = arr as string[];
            return (
            <div key={h} className="p-2 bg-dark-elevated rounded">
              <div className="text-xs text-dark-text-secondary mb-1">Hash: {h}</div>
              {list.map((p: string) => (
                <div key={p} className="text-sm">{p}</div>
              ))}
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
