// catalogue D01-025, safe form: plain filter, no $where.
module.exports = (req, res, db) => {
  db.collection('users').find({ country: String(req.query.country) })
    .toArray((err, docs) => res.json(docs));
};
