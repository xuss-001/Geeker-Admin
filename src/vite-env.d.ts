/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AUTH_DATA_SOURCE: "local" | "api";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
