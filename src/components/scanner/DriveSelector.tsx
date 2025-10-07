import React, { useEffect, useState } from 'react';

export default function DriveSelector({ onSelect }: { onSelect?: (path: string) => void }) {
  const [drives, setDrives] = useState([] as string[]);

  useEffect(() => {
    // Basic implementation: on Windows common drives
    const common = ['C:\\', 'D:\\', 'E:\\'];
    setDrives(common);
  }, []);

  return (
    <div className="p-3 bg-dark-surface rounded">
      <h3 className="text-sm font-semibold mb-2">Drives</h3>
      <div className="flex flex-col gap-2">
  {drives.map((d: string) => (
          <button key={d} onClick={() => onSelect?.(d)} className="text-left px-2 py-1 rounded hover:bg-dark-elevated">{d}</button>
        ))}
      </div>
    </div>
  );
}
