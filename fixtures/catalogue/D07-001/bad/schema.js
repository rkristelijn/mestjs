// catalogue D07-001, bad form. INTENTIONAL (CWE-521): Joi and zod limits too tight.
const Joi = require('joi');
const { z } = require('zod');

exports.joi = Joi.object({ password: Joi.string().min(6).max(32) });
exports.zod = z.object({ password: z.string().min(6).max(16) });
exports.regex = /^.{1,20}$/;
