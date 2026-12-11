declare module "next/app" {
  import type { ComponentType } from "react";

  export interface AppProps {
    Component: ComponentType<Record<string, unknown>>;
    pageProps: Record<string, unknown>;
  }
}

declare module "next/head" {
  import type { ComponentType, ReactNode } from "react";

  const Head: ComponentType<{ children?: ReactNode }>;
  export default Head;
}
