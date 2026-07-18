// Selects the active environment, equivalent to Angular's `fileReplacements`:
//   astro dev   -> environment.ts        (import.meta.env.PROD === false)
//   astro build -> environment.prod.ts   (import.meta.env.PROD === true)
// The unused file is tree-shaken out of the bundle.
import { environment as devEnvironment } from './environments/environment';
import { environment as prodEnvironment } from './environments/environment.prod';

const selected = import.meta.env.PROD ? prodEnvironment : devEnvironment;

// Optional override: set PUBLIC_BASE_URL in a .env file to point at a different API
// without editing the environment files (handy for staging/local backends).
export const environment = {
  ...selected,
  url: import.meta.env.PUBLIC_BASE_URL || selected.url,
};
