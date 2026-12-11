import Head from "next/head";
import CategoryPage from "@/components/category-page";
import { categories } from "@/data/products";

export async function getStaticPaths(){
 const paths=categories.filter((category)=>category!=="All").map((category)=>({params:{slug:category.toLowerCase()}}));
 return {paths,fallback:false};
}

export async function getStaticProps({params}:{params:{slug:string}}){
 const category=categories.find((value)=>value!=="All"&&value.toLowerCase()===params.slug.toLowerCase());
 if(!category)return {notFound:true};
 return {props:{category}};
}

export default function CategoryRoute({category}:{category:string}){
 return <>
  <Head>
   <title>{category==="Desk"?"Workspace":category} | NEXTR Commerce</title>
   <meta name="description" content={"Browse the "+category.toLowerCase()+" sample collection at NEXTR Commerce."}/>
   <meta name="robots" content="noindex,nofollow"/>
  </Head>
  <CategoryPage category={category}/>
 </>;
}
