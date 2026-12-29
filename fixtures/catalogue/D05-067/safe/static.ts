// catalogue D05-067, safe form: files are served, the folder is not listed.
import express from 'express';
export const mountStatic = (app: express.Express) => {
  app.use('/uploads', express.static('uploads', { index: false }));
};
