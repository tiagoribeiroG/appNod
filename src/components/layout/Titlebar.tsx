import React from 'react';

export default function Titlebar() {
  return (
    <div className="h-12 flex items-center justify-between px-4 bg-dark-surface shadow-elevated">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-dark-accent rounded flex items-center justify-center text-white">FM</div>
        <div className="text-white font-semibold">File Manager Pro</div>
      </div>
      <div className="flex items-center gap-2">
        <button className="px-3 py-1 rounded hover:bg-dark-elevated">Search</button>
        <button className="px-3 py-1 rounded hover:bg-dark-elevated">View</button>
        <button className="px-3 py-1 rounded hover:bg-dark-elevated">Settings</button>
      </div>
    </div>
  );
}
