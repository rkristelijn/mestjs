// catalogue D05-067, bad form. INTENTIONAL (CWE-548): the reports folder is listable.
const express = require('express');
const serveIndex = require('serve-index');
module.exports.mount = (app) => app.use('/reports', express.static('reports'), serveIndex('reports'));
