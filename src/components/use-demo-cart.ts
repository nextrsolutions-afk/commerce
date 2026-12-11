"use client";
import { useEffect,useMemo,useState } from "react";
import { products,type Product } from "../data/products";
import { calculateDemoSubtotal,normalizeCartQuantity } from "../lib/catalog";
import { restoreDemoCart,serializeDemoCart,type DemoCartLine } from "../lib/cart-storage";

const STORAGE_KEY="nextr-commerce:demo-cart:v1";

export function useDemoCart() {
 const [cart,setCart]=useState<DemoCartLine[]>([]);
 const [hydrated,setHydrated]=useState(false);

 useEffect(()=>{
  try { setCart(restoreDemoCart(window.localStorage.getItem(STORAGE_KEY),products)); }
  catch { setCart([]); }
  setHydrated(true);
 },[]);

 useEffect(()=>{
  if(!hydrated) return;
  try { window.localStorage.setItem(STORAGE_KEY,serializeDemoCart(cart)); }
  catch { /* Storage may be unavailable; in-memory cart still works. */ }
 },[cart,hydrated]);

 function add(product:Product,quantity=1) {
  const amount=normalizeCartQuantity(quantity);
  setCart((current)=>{
   const found=current.find((line)=>line.product.id===product.id);
   if(found) return current.map((line)=>line.product.id===product.id?{...line,quantity:Math.min(99,line.quantity+amount)}:line);
   return [...current,{product,quantity:amount}];
  });
 }

 function adjust(id:string,delta:number) {
  setCart((current)=>current.map((line)=>line.product.id===id?{...line,quantity:Math.min(99,Math.max(0,line.quantity+delta))}:line).filter((line)=>line.quantity>0));
 }

 function clear() { setCart([]); }

 const count=useMemo(()=>cart.reduce((sum,line)=>sum+line.quantity,0),[cart]);
 const subtotal=useMemo(()=>calculateDemoSubtotal(cart),[cart]);
 return {cart,count,subtotal,add,adjust,clear,hydrated};
}
