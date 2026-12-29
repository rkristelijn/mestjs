// catalogue D01-001, bad form. INTENTIONAL (CWE-89): the id is concatenated into SQL.
module.exports.byId = (db, id) => db.query('SELECT id, name FROM users WHERE id = ' + id);
