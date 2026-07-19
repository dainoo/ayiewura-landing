// Production environment (used by `astro build`).
// Mirrors ayiewura/src/environments/environment.prod.ts
export const environment = {
  production: true,
  local_storage_key: 'ayiewura_session',
  auth_url: 'https://ayiewuraservices.ctrloption.com/api/auth',
  url: 'https://ayiewuraservices.ctrloption.com/api/v1',
  api_url: 'https://ayiewuraservices.ctrloption.com/api',
  admin_app_url: 'https://ayiewuraadmin.ctrloption.com',   // Angular admin frontend (prod) — see ayiewuraservices WebConfig CORS origins
  sourceCode: 'ayiewura_WEB',
  api_key: 'ayiewura_secret_key_2024',
  timeout: 30000,
};
