import React from 'react';

const items = ['Scanner', 'Duplicates', 'Gallery', 'Stats', 'Settings'];

export default function Sidebar({ active = 'Scanner', onSelect }: { active?: string; onSelect?: (s: string) => void }) {
  return (
    <div className="w-20 bg-dark-surface h-full flex flex-col items-center py-4 gap-4">
      {items.map((it) => (
        <button key={it} onClick={() => onSelect?.(it)} className={`w-12 h-12 rounded ${active===it? 'bg-dark-accent':'bg-transparent'} flex items-center justify-center`}>
          <div className="text-sm text-dark-text-primary">{it[0]}</div>
        </button>
      ))}
    </div>
  );
}
