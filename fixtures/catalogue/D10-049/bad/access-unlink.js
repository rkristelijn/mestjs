// catalogue D10-049, bad form. INTENTIONAL (CWE-367): access check, then unlink by the same name.
const fs = require('fs');

function remove(file) {
  fs.access(file, (err) => {
    if (!err) fs.unlink(file, () => {});
  });
}
