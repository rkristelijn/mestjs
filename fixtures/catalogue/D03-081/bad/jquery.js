// catalogue D03-081, bad form. INTENTIONAL (CWE-79): jQuery .html() with non-literal value.
$('#results').html(data.message);
$('#name').html(location.hash.slice(1));
