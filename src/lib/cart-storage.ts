import type { Product } from "../data/products";
export type DemoCartLine = { product:Product; quantity:number };

export function restoreDemoCart(raw:string|null,catalogue:Product[]):DemoCartLine[] {
 if(!raw) return [];
 try {
  const parsed:unknown=JSON.parse(raw);
  if(!Array.isArray(parsed)) return [];
  const byId=new Map(catalogue.map((product)=>[product.id,product]));
  const quantities=new Map<string,number>();
  for(const item of parsed) {
   if(typeof item!=="object"||item===null) continue;
   const row=item as {productId?:unknown;quantity?:unknown};
   if(typeof row.productId!=="string"||!Number.isInteger(row.quantity)) continue;
   const product=byId.get(row.productId);
   const quantity=row.quantity as number;
   if(!product||quantity<1) continue;
   quantities.set(row.productId,Math.min(99,(quantities.get(row.productId)??0)+quantity));
  }
  return Array.from(quantities.entries()).map(([id,quantity])=>({product:byId.get(id) as Product,quantity}));
 } catch {
  return [];
 }
}

export function serializeDemoCart(lines:DemoCartLine[]):string {
 return JSON.stringify(lines.map((line)=>({productId:line.product.id,quantity:line.quantity})));
}
