# File Manager Pro (scaffold)

This is a minimal scaffold for the File Manager Pro app (Electron + React + Vite + TypeScript).

Getting started (Windows PowerShell):

```powershell
cd C:\Users\User\Documents\appWinJs
npm install
npm run dev   # starts Vite dev server
# In a second terminal
npm run start # runs Electron which will load the Vite app
```

Notes:
- This scaffold focuses on the renderer + main IPC bridge. Install dependencies before running.
- The project uses a secure preload to expose only necessary APIs.
- Further work: add workers, hashing, thumbnails, tests, and packaging.
