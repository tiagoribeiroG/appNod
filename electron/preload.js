let ipcRenderer;
try {
  ({ contextBridge, ipcRenderer } = require('electron'));
} catch (e) {
  // running outside Electron (e.g., in unit tests)
}

(contextBridge || { exposeInMainWorld: () => {} }).exposeInMainWorld('electronAPI', {
  scanDirectory: (dirPath, options) => ipcRenderer ? ipcRenderer.invoke('scan-directory', dirPath, options) : Promise.resolve([]),
  onScanProgress: (cb) => ipcRenderer ? ipcRenderer.on('scan-progress', cb) : null,
  calculateHash: (filePath) => ipcRenderer ? ipcRenderer.invoke('calculate-hash', filePath) : Promise.resolve(null),
  moveToTrash: (filePath) => ipcRenderer ? ipcRenderer.invoke('move-to-trash', filePath) : Promise.resolve(false),
});
