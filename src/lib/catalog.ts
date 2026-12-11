import type { Product } from "../data/products";
export type SortMode = "featured"|"price-low"|"price-high"|"rating";
export function filterProducts(items:Product[],query:string,category:string,sort:SortMode="featured"):Product[] {
 const q=query.trim().toLocaleLowerCase();
 const filtered=items.filter((p)=> (category==="All"||p.category===category) && (!q||[p.name,p.category,p.description].join(" ").toLocaleLowerCase().includes(q)));
 return [...filtered].sort((a,b)=>sort==="price-low"?a.price-b.price:sort==="price-high"?b.price-a.price:sort==="rating"?b.rating-a.rating:0);
}
export function getProductBySlug(items:Product[],slug:string):Product|undefined {
 return items.find((product)=>product.slug===slug);
}
export function normalizeCartQuantity(value:number):number {\n return Number.isFinite(value)?Math.min(99,Math.max(1,Math.floor(value))):1;\n}\nexport function calculateDemoSubtotal(lines:Array<{product:Product;quantity:number}>):number {
 return lines.reduce((sum,line)=>sum+line.product.price*(Number.isFinite(line.quantity)?Math.max(0,Math.floor(line.quantity)):0),0);
}
