"use client";
import { useEffect,useMemo,useState } from "react";
import { products } from "../data/products";
import { filterProducts,type PriceRange,type SortMode } from "../lib/catalog";
import { restoreWishlist,serializeWishlist,toggleWishlistItem } from "../lib/wishlist-storage";
import { useDemoCart } from "./use-demo-cart";
import ProductArtwork from "./product-artwork";

const WISHLIST_KEY="nextr-commerce:wishlist:v1";

export default function CategoryPage({category}:{category:string}){
 const [query,setQuery]=useState("");
 const [sort,setSort]=useState<SortMode>("featured");
 const [priceRange,setPriceRange]=useState<PriceRange>("all");
 const [notice,setNotice]=useState("");
 const [savedIds,setSavedIds]=useState<string[]>([]);
 const [wishlistHydrated,setWishlistHydrated]=useState(false);
 const {count,add}=useDemoCart();
 const shown=useMemo(()=>filterProducts(products,query,category,sort,priceRange),[query,category,sort,priceRange]);
 useEffect(()=>{
  try{setSavedIds(restoreWishlist(window.localStorage.getItem(WISHLIST_KEY),products));}
  catch{setSavedIds([]);}
  setWishlistHydrated(true);
 },[]);
 useEffect(()=>{
  if(!wishlistHydrated)return;
  try{window.localStorage.setItem(WISHLIST_KEY,serializeWishlist(savedIds,products));}
  catch{/* Saved items remain available for this session. */}
 },[savedIds,wishlistHydrated]);
 function toggleSaved(id:string){setSavedIds((current)=>toggleWishlistItem(current,id));}
 return <main className="category-shell">
  <div className="preview-strip">DEVELOPMENT PREVIEW <span>·</span> SAMPLE PRODUCTS — NOT FOR PURCHASE</div>
  <header className="category-header"><a className="brand" href="/">NEXTR<span>.</span></a><nav aria-label="Store navigation"><a href="/">Discover</a><a href="/category/tech">Tech</a><a href="/category/desk">Workspace</a><a href="/category/travel">Travel</a></nav><a className="bag-button" href="/?bag=open">Demo bag <b>{count}</b></a></header>
  <p className="category-breadcrumb"><a href="/">Discover</a><span>/</span>{category==="Desk"?"Workspace":category}</p>
  <section className="category-intro"><p className="eyebrow">THE COLLECTION</p><h1>{category==="Desk"?"Workspace":category}<em>.</em></h1><p>Explore the sample {category.toLowerCase()} collection. Product details and prices are illustrative previews.</p></section>
  <section className="category-results" aria-label={category+" products"}>
   <div className="category-toolbar"><label className="search"><span>⌕</span><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder={"Search "+category.toLowerCase()} aria-label={"Search "+category+" products"}/></label><label className="category-sort"><span className="sr-only">Filter by price</span><select value={priceRange} onChange={(e)=>setPriceRange(e.target.value as PriceRange)}><option value="all">All prices</option><option value="under-25">Under $25</option><option value="25-50">$25–$50</option><option value="50-plus">$50+</option></select></label><label className="category-sort"><span className="sr-only">Sort products</span><select value={sort} onChange={(e)=>setSort(e.target.value as SortMode)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label></div>
   <div className="category-count"><span>{shown.length} sample {shown.length===1?"item":"items"} · {savedIds.length} saved</span><span>DEMO CATALOGUE · NOT FOR PURCHASE</span></div>
   {shown.length?<div className="grid">{shown.map((p)=><article className="product" key={p.id}><a className={"product-art art-"+p.tone} href={"/products/"+p.slug} aria-label={"View "+p.name+" details"}><ProductArtwork product={p}/><small className="quick">View details ↗</small></a><button className={savedIds.includes(p.id)?"save-product saved":"save-product"} onClick={()=>toggleSaved(p.id)} aria-label={savedIds.includes(p.id)?"Remove "+p.name+" from saved items":"Save "+p.name} aria-pressed={savedIds.includes(p.id)}>{savedIds.includes(p.id)?"♥":"♡"}</button><div className="product-meta"><span>{p.category}</span><span>★ {p.rating.toFixed(1)}</span></div><h3><a href={"/products/"+p.slug}>{p.name}</a></h3><p>{p.description}</p><div className="product-bottom"><b>{"Demo $"+p.price.toFixed(2)}</b><button onClick={()=>{add(p);setNotice(p.name+" added to your demo bag.");}} aria-label={"Add "+p.name+" to demo bag"}>＋</button></div></article>)}</div>:<div className="empty"><h3>No matches just yet.</h3><p>Try a different search term.</p><button onClick={()=>{setQuery("");setPriceRange("all");setSort("featured");}}>Clear filters ↗</button></div>}
   {notice&&<p className="category-notice" role="status">{notice} <a href="/?bag=open">Open demo bag ↗</a></p>}
  </section>
  <footer className="category-footer"><a className="brand" href="/">NEXTR<span>.</span></a><a href="/">Back to Discover ↗</a><small>Development preview · Sample listings only</small></footer>
 </main>;
}
