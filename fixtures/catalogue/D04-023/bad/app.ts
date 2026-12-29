// catalogue D04-023, bad form. INTENTIONAL (CWE-352): csrf before methodOverride.
import express from 'express';
import csrf from 'csurf';
import methodOverride from 'method-override';

const app = express();
app.use(csrf());
app.use(methodOverride('_method'));
