// catalogue D12-087, bad form. INTENTIONAL (CWE-94): BrowserView with nodeIntegration.
const { BrowserView } = require('electron');

const view = new BrowserView({
  webPreferences: {
    nodeIntegration: true,
    contextIsolation: false,
  },
});
module.exports = view;
