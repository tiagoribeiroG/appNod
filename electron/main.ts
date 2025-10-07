import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';

// Configurações específicas para Windows
const windowsSettings = {
  frame: false,
  transparent: true,
  backgroundColor: '#00000000',
  webPreferences: {
    nodeIntegration: true,
    contextIsolation: false,
    webSecurity: true
  }
};

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    ...windowsSettings,
    icon: path.join(__dirname, '../assets/icon.ico')
  });

  // Em desenvolvimento, use o servidor local
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    // Em produção, carregue o arquivo HTML compilado
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Otimizações para Windows
  mainWindow.setMenuBarVisibility(false);
  mainWindow.on('ready-to-show', () => {
    mainWindow.show();
  });
}

// Lidar com configurações específicas do Windows
app.on('ready', () => {
  // Verifica se está rodando no Windows
  if (process.platform === 'win32') {
    // Desabilitar aceleração de hardware se houver problemas de renderização
    app.disableHardwareAcceleration();
    
    // Habilitar modo DPI aware para melhor renderização em monitores HiDPI
    if (process.platform === 'win32') {
      app.commandLine.appendSwitch('high-dpi-support', '1');
      app.commandLine.appendSwitch('force-device-scale-factor', '1');
    }
  }
  
  createWindow();
});

// Garantir que o app feche corretamente no Windows
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers para funcionalidades do Windows
ipcMain.handle('minimize-window', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) win.minimize();
});

ipcMain.handle('maximize-window', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) {
    if (win.isMaximized()) {
      win.restore();
    } else {
      win.maximize();
    }
  }
});

ipcMain.handle('close-window', () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) win.close();
});