// catalogue D01-023, bad form. INTENTIONAL (CWE-943): the request body decides what is deleted.
module.exports.purge = async (req, res, db) => res.json(await db.collection('sessions').deleteMany(req.body));
