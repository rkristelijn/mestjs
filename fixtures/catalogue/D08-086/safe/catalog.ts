// catalogue D08-086, safe form: public catalogue data may be cached publicly.
import express from 'express';
const app = express();
app.get('/api/catalog', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json({ items: ['tea', 'coffee'] });
});
