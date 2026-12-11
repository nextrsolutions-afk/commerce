declare module "next/app" {
  import type { ComponentType } from "react";

  export interface AppProps {
    Component: ComponentType<Record<string, unknown>>;
    pageProps: Record<string, unknown>;
  }
}

declare module "next/head" {
  import type { ComponentType, PropsWithChildren } from "react";

  const Head: ComponentType<PropsWithChildren<Record<string, never>>>;
  export default Head;
}
