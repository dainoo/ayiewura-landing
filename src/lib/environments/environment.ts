// Development environment (used by `astro dev`).
// Mirrors ayiewura/src/environments/environment.ts
export const environment = {
  production: false,
  local_storage_key: 'ayiewura_session',
  auth_url: 'http://localhost:8080/api/auth',
  url: 'http://localhost:8080/api/v1',
  api_url: 'http://localhost:8080/api',
  admin_app_url: 'http://localhost:4200',   // Angular admin frontend — `ng serve` default port
  sourceCode: 'ayiewura_WEB',
  api_key: 'ayiewura_secret_key_2024',
  timeout: 30000,
};
