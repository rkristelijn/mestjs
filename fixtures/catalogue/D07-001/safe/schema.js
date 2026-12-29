// catalogue D07-001, safe form: Joi and zod with min 10 and max 128.
const Joi = require('joi');
const { z } = require('zod');

exports.joi = Joi.object({ password: Joi.string().min(10).max(128) });
exports.zod = z.object({ password: z.string().min(10).max(128) });
exports.username = Joi.string().min(3).max(20);
