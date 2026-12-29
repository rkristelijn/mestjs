// catalogue D05-067, safe form: static files only, no index pages.
const express = require('express');
module.exports.mount = (app) => app.use('/reports', express.static('reports', { index: false, dotfiles: 'deny' }));
