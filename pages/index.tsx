import Head from "next/head";
import Storefront from "@/components/storefront";

export default function HomePage() {
  return <>
    <Head>
      <title>NEXTR Commerce — Thoughtful Finds</title>
      <meta name="description" content="A thoughtful sample storefront in development. Sample listings and prices are for preview only." />
      <meta name="robots" content="noindex,nofollow" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#f5f3ee" />
    </Head>
    <Storefront />
  </>;
}
