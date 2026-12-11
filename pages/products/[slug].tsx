import Head from "next/head";
import ProductDetail from "@/components/product-detail";
import { products } from "@/data/products";
import { getProductBySlug } from "@/lib/catalog";

export async function getStaticPaths() {
  return { paths: products.map((product) => ({ params: { slug: product.slug } })), fallback: false };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(products, params.slug);
  if (!product) return { notFound: true };
  return { props: { product } };
}

export default function ProductPage({ product }: { product: (typeof products)[number] }) {
  return <>
    <Head>
      <title>{product.name} | NEXTR Commerce</title>
      <meta name="description" content={product.description} />
      <meta name="robots" content="noindex,nofollow" />
    </Head>
    <ProductDetail product={product} />
  </>;
}
