interface ImportMetaEnv {
  /** Optional override for the API base URL (see src/lib/env.ts). */
  readonly PUBLIC_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
