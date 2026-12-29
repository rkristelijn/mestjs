// catalogue D12-087, safe form: nodeIntegration only in a worker option, window is locked.
const { BrowserWindow } = require('electron');

const win = new BrowserWindow({
  webPreferences: { preload: __dirname + '/preload.js', nodeIntegrationInWorker: false },
});
module.exports = win;
