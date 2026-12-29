// catalogue D06-114, bad form. INTENTIONAL (CWE-287): PKCE not required, implicit enabled.
const Provider = require('oidc-provider');
const oidc = new Provider('https://idp.example.invalid', {
  pkce: { required: () => false },
  features: { devInteractions: { enabled: false } },
  clients: [{ client_id: 'app', grant_types: ['implicit', 'password'], redirect_uris: ['https://app.example.invalid/*'] }],
});
