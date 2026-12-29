// catalogue D01-025, bad form. INTENTIONAL (CWE-943): $where built from query.
module.exports = (req, res, db) => {
  db.collection('users').find({ $where: "this.country == '" + req.query.country + "'" })
    .toArray((err, docs) => res.json(docs));
};
