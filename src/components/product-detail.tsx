"use client";
import { useEffect,useState } from "react";
import { products,type Product } from "../data/products";
import { restoreWishlist,serializeWishlist,toggleWishlistItem } from "../lib/wishlist-storage";
import { useDemoCart } from "./use-demo-cart";
import CatGuideFace from "./cat-guide-face";
import ProductArtwork from "./product-artwork";

function CatFace(){return <CatGuideFace/>;}

export default function ProductDetail({product}:{product:Product}) {
 const cart=useDemoCart();
 const [added,setAdded]=useState(false);
 const [saved,setSaved]=useState(false);
 const [quantity,setQuantity]=useState(1);
 useEffect(()=>{try{setSaved(restoreWishlist(window.localStorage.getItem("nextr-commerce:wishlist:v1"),products).includes(product.id));}catch{setSaved(false);}},[product.id]);
 function toggleSaved(){try{const current=restoreWishlist(window.localStorage.getItem("nextr-commerce:wishlist:v1"),products);const next=toggleWishlistItem(current,product.id);window.localStorage.setItem("nextr-commerce:wishlist:v1",serializeWishlist(next,products));setSaved(next.includes(product.id));}catch{setSaved((value)=>!value);}}
 return <main className="detail-shell">
  <div className="preview-strip">DEVELOPMENT PREVIEW <span>·</span> SAMPLE PRODUCT — NOT FOR PURCHASE</div>
  <header className="detail-header"><a className="brand" href="/">NEXTR<span>.</span></a><a className="bag-button" href="/?bag=open">Demo bag <b>{cart.count}</b></a></header>
  <p className="detail-breadcrumb"><a href="/#collection">Collection</a><span>/</span>{product.category}<span>/</span>{product.name}</p>
  <section className="detail-layout">
   <div className={"detail-visual art-"+product.tone}><ProductArtwork product={product}/><small>ILLUSTRATIVE PRODUCT ART</small></div>
   <div className="detail-copy"><p className="eyebrow">{product.category.toUpperCase()} · SAMPLE ITEM</p><h1>{product.name}</h1><p className="detail-description">{product.description}</p><div className="detail-rating">★ {product.rating.toFixed(1)} <span>Sample rating · not customer reviews</span></div><div className="detail-price">Demo ${product.price.toFixed(2)}</div><p className="detail-note">{product.detail}</p><p className="detail-note detail-warning">This listing is sample data. No verified stock, compatibility, warranty, delivery or returns information is available.</p><div className="detail-actions"><div className="detail-quantity" aria-label="Choose quantity"><button type="button" onClick={()=>setQuantity((value)=>Math.max(1,value-1))} disabled={quantity<=1} aria-label="Decrease quantity">−</button><output aria-live="polite">{quantity}</output><button type="button" onClick={()=>setQuantity((value)=>Math.min(99,value+1))} disabled={quantity>=99} aria-label="Increase quantity">＋</button></div><button className="dark-button detail-add" onClick={()=>{cart.add(product,quantity);setAdded(true);}}>Add to demo bag ↗</button><button className={saved?"detail-save saved":"detail-save"} onClick={toggleSaved} aria-pressed={saved}>{saved?"♥ Saved":"♡ Save item"}</button></div>{added&&<p className="added-message" aria-live="polite">Added {quantity} {quantity===1?"item":"items"} to your demo bag. <a href="/?bag=open">Open bag ↗</a></p>}<a className="detail-back" href="/#collection">← Continue browsing</a></div>
  </section>
  <section className="detail-footer"><div><CatFace/></div><p>Need help exploring? The optional cat guide is available on the storefront.</p><a href="/">Back to NEXTR Commerce ↗</a></section>
 </main>;
}
