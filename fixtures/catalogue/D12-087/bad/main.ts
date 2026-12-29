// catalogue D12-087, bad form. INTENTIONAL (CWE-94): nodeIntegration enabled.
import { BrowserWindow } from 'electron';

const win = new BrowserWindow({
  width: 800,
  height: 600,
  webPreferences: { nodeIntegration: true },
});
win.loadURL('https://example.invalid/app');
