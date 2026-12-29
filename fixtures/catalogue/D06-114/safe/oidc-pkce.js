// catalogue D06-114, safe form: PKCE required, code flow only, exact redirect URIs.
import Provider from 'oidc-provider';
const oidc = new Provider('https://idp.example.invalid', {
  pkce: { required: () => true },
  clients: [{ client_id: 'app', grant_types: ['authorization_code'], redirect_uris: ['https://app.example.invalid/cb'] }],
});
