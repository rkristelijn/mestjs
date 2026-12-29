// catalogue D04-023, safe form: methodOverride registered ahead of csrf.
import express from 'express';
import csrf from 'csurf';
import methodOverride from 'method-override';

const app = express();
app.use(methodOverride('_method'));
app.use(csrf());
