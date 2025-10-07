import create from 'zustand';

// workaround: Type inference for create generic in some TS configs can fail; cast to any where needed
const createAny: any = create;

export interface FileItem {
  name: string;
  path: string;
  size: number;
  extension: string;
  created?: string | Date;
  modified?: string | Date;
}

interface FilesStore {
  files: FileItem[];
  setFiles: (files: FileItem[]) => void;
  addFile: (file: FileItem) => void;
  clear: () => void;
  selectedFiles: string[];
  setSelectedFiles: (paths: string[]) => void;
}

export const useFilesStore = createAny((set: any) => ({
  files: [] as FileItem[],
  setFiles: (files: FileItem[]) => set({ files }),
  addFile: (file: FileItem) => set((state: any) => ({ files: [...state.files, file] })),
  clear: () => set({ files: [] }),
  selectedFiles: [] as string[],
  setSelectedFiles: (paths: string[]) => set({ selectedFiles: paths }),
}));

// Provide a typed wrapper for consumers
export type UseFilesStore = {
  files: FileItem[];
  setFiles: (files: FileItem[]) => void;
  addFile: (file: FileItem) => void;
  clear: () => void;
};

