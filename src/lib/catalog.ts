import type { Product } from "../data/products";
export type SortMode = "featured"|"price-low"|"price-high"|"rating";
export type PriceRange = "all"|"under-25"|"25-50"|"50-plus";
export function filterProducts(items:Product[],query:string,category:string,sort:SortMode="featured",priceRange:PriceRange="all"):Product[] {
 const q=query.trim().toLocaleLowerCase();
 const inPriceRange=(price:number)=>priceRange==="under-25"?price<25:priceRange==="25-50"?price>=25&&price<=50:priceRange==="50-plus"?price>50:true;
 const filtered=items.filter((p)=> (category==="All"||p.category===category) && inPriceRange(p.price) && (!q||[p.name,p.category,p.description].join(" ").toLocaleLowerCase().includes(q)));
 return [...filtered].sort((a,b)=>sort==="price-low"?a.price-b.price:sort==="price-high"?b.price-a.price:sort==="rating"?b.rating-a.rating:0);
}
export function getProductBySlug(items:Product[],slug:string):Product|undefined {
 return items.find((product)=>product.slug===slug);
}
export function normalizeCartQuantity(value:number):number {
 return Number.isFinite(value)?Math.min(99,Math.max(1,Math.floor(value))):1;
}
export function calculateDemoSubtotal(lines:Array<{product:Product;quantity:number}>):number {
 return lines.reduce((sum,line)=>sum+line.product.price*(Number.isFinite(line.quantity)?Math.max(0,Math.floor(line.quantity)):0),0);
}
