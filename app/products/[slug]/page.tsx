import { notFound } from "next/navigation";
import ProductDetail from "@/components/product-detail";
import { products } from "@/data/products";
import { getProductBySlug } from "@/lib/catalog";

export const dynamicParams = false;

export async function generateStaticParams() {
 return products.map((product)=>({slug:product.slug}));
}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;
 const product=getProductBySlug(products,slug);
 if(!product) return {title:"Item not found",robots:{index:false,follow:false}};
 return {
  title:product.name,
  description:product.description,
  robots:{index:false,follow:false}
 };
}

export default async function ProductPage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;
 const product=getProductBySlug(products,slug);
 if(!product) notFound();
 return <ProductDetail product={product}/>;
}
