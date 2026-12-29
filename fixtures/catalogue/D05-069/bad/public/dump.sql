-- catalogue D05-069, bad form. INTENTIONAL (CWE-530): database dump in web root.
INSERT INTO users (id, email) VALUES (1, 'user@example.invalid');
