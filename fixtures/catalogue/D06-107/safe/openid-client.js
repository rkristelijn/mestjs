// catalogue D06-107, safe form: openid-client callback checks nonce and state.
module.exports = async function cb(client, req, saved) {
  const set = await client.callback('https://app.example.invalid/cb', client.callbackParams(req), { nonce: saved.nonce, state: saved.state });
  return set.claims();
};
