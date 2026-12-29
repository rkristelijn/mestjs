// catalogue D05-067, bad form. INTENTIONAL (CWE-548): the uploads folder is listable.
import express from 'express';
import serveIndex from 'serve-index';
export const mountStatic = (app: express.Express) => {
  app.use('/uploads', express.static('uploads'), serveIndex('uploads', { icons: true }));
};
