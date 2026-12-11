"use client";
import { useState } from "react";
import type { Product } from "../data/products";
import { useDemoCart } from "./use-demo-cart";

function CatFace(){return <span className="cat-face" aria-hidden="true"><i>⌃　⌃</i><b>•　•</b><small>⌣</small></span>;}

export default function ProductDetail({product}:{product:Product}) {
 const cart=useDemoCart();
 const [added,setAdded]=useState(false);
 return <main className="detail-shell">
  <div className="preview-strip">DEVELOPMENT PREVIEW <span>·</span> SAMPLE PRODUCT — NOT FOR PURCHASE</div>
  <header className="detail-header"><a className="brand" href="/">NEXTR<span>.</span></a><a className="bag-button" href="/?bag=open">Demo bag <b>{cart.count}</b></a></header>
  <p className="detail-breadcrumb"><a href="/#collection">Collection</a><span>/</span>{product.category}<span>/</span>{product.name}</p>
  <section className="detail-layout">
   <div className={"detail-visual art-"+product.tone}><span className="art-shape">{product.visual}</span><small>ILLUSTRATIVE PRODUCT ART</small></div>
   <div className="detail-copy"><p className="eyebrow">{product.category.toUpperCase()} · SAMPLE ITEM</p><h1>{product.name}</h1><p className="detail-description">{product.description}</p><div className="detail-rating">★ {product.rating.toFixed(1)} <span>Sample rating · not customer reviews</span></div><div className="detail-price">Demo ${product.price.toFixed(2)}</div><p className="detail-note">{product.detail}</p><p className="detail-note detail-warning">This listing is sample data. No verified stock, compatibility, warranty, delivery or returns information is available.</p><button className="dark-button detail-add" onClick={()=>{cart.add(product);setAdded(true);}}>Add to demo bag ↗</button>{added&&<p className="added-message" aria-live="polite">Added to your demo bag. <a href="/?bag=open">Open bag ↗</a></p>}<a className="detail-back" href="/#collection">← Continue browsing</a></div>
  </section>
  <section className="detail-footer"><div><CatFace/></div><p>Need help exploring? The optional cat guide is available on the storefront.</p><a href="/">Back to NEXTR Commerce ↗</a></section>
 </main>;
}
