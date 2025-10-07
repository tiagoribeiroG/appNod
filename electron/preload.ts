import { contextBridge, ipcRenderer } from 'electron';

// API segura para comunicação com o processo principal
contextBridge.exposeInMainWorld('electronAPI', {
  // Controles da janela
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  maximizeWindow: () => ipcRenderer.invoke('maximize-window'),
  closeWindow: () => ipcRenderer.invoke('close-window'),
  
  // Sistema de arquivos
  openDirectory: () => ipcRenderer.invoke('dialog:openDirectory'),
  
  // Sistema operacional
  platform: process.platform,
  isWindows: process.platform === 'win32'
});