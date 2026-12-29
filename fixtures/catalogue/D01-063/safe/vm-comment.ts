// catalogue D01-063, safe form: vm named only in a comment.
// new Script(event.body) was removed, see the ticket.
export const handler = async (event: any) => ({ statusCode: 200, body: String(event.body).length });
