const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs').promises;
const crypto = require('crypto');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 600,
    frame: false,
    backgroundColor: '#1E1E1E',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // In development we load the Vite dev server. In production we load the built files.
  try {
    if (process.env.NODE_ENV === 'development') {
      mainWindow.loadURL('http://localhost:5173');
    } else {
      // When packaged with electron-builder, the dist folder is included next to electron
      const indexPath = path.join(__dirname, '../dist/index.html');
      mainWindow.loadFile(indexPath);
    }
  } catch (err) {
    console.error('Failed to load renderer:', err);
  }
}

// Basic and safe IPC handlers
ipcMain.handle('scan-directory', async (event, dirPath, options) => {
  const files = [];
  const allowedExts = Array.isArray(options?.extensions) ? options.extensions : [];

  async function scanDir(dir) {
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch (err) {
      // ignore unreadable folders
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        // skip system folders
        const base = entry.name.toLowerCase();
        if (["node_modules", ".git", "system volume information", "$recycle.bin", "appdata"].includes(base)) continue;
        await scanDir(fullPath);
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (allowedExts.length === 0 || allowedExts.includes(ext)) {
          try {
            const stats = await fs.stat(fullPath);
            files.push({
              name: entry.name,
              path: fullPath,
              size: stats.size,
              created: stats.birthtime,
              modified: stats.mtime,
              extension: ext
            });
          } catch (e) {
            // ignore file stat errors
          }
        }
      }

      // progress update
      event.sender.send('scan-progress', files.length);
    }
  }

  await scanDir(dirPath);
  return files;
});

ipcMain.handle('calculate-hash', async (event, filePath) => {
  const hash = crypto.createHash('md5');
  const stream = require('fs').createReadStream(filePath);

  return new Promise((resolve, reject) => {
    stream.on('data', chunk => hash.update(chunk));
    stream.on('end', () => resolve(hash.digest('hex')));
    stream.on('error', reject);
  });
});

ipcMain.handle('move-to-trash', async (event, filePath) => {
  const trash = require('trash');
  try {
    await trash(filePath);
    return true;
  } catch (err) {
    return false;
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
