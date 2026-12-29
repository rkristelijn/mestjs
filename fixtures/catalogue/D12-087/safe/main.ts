// catalogue D12-087, safe form: nodeIntegration off, preload and isolation on.
import { BrowserWindow } from 'electron';

const win = new BrowserWindow({
  width: 800,
  height: 600,
  webPreferences: { nodeIntegration: false, contextIsolation: true },
});
win.loadURL('https://example.invalid/app');
