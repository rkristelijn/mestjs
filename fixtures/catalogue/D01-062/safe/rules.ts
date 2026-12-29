// catalogue D01-062, safe form: rules are data, evaluated by a fixed interpreter.
type Rule = { field: string; equals: string };
export const evaluateRule = (rule: Rule, input: Record<string, unknown>) => input[rule.field] === rule.equals;
