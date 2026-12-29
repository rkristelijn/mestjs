# catalogue D09-079, bad form. INTENTIONAL (CWE-668): docker run publishes on all interfaces.
docker run -d -p 3000:3000 example.invalid/api:1
