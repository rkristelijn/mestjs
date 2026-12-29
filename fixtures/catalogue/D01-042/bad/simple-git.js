// catalogue D01-042, bad form. INTENTIONAL (CWE-88): simple-git fetch with a request value.
const simpleGit = require('simple-git');

const git = simpleGit('/srv/repos/app');
module.exports = async (req, res) => {
  await git.fetch(req.query.remote);
  res.sendStatus(204);
};
