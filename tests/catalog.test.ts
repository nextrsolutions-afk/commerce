import test from "node:test";
import assert from "node:assert/strict";
import { products,categories } from "../src/data/products";
import { calculateDemoSubtotal,filterProducts,getProductBySlug,normalizeCartQuantity } from "../src/lib/catalog";

test("search is case-insensitive",()=>{const result=filterProducts(products,"WIRELESS","All");assert.equal(result.length,1);assert.equal(result[0].id,"sample-01");});
test("category filter returns matching items",()=>{const result=filterProducts(products,"","Tech");assert.equal(result.length,2);assert.ok(result.every((p)=>p.category==="Tech"));});
test("price sorting works in both directions",()=>{assert.equal(filterProducts(products,"","All","price-low")[0].price,18);assert.equal(filterProducts(products,"","All","price-high")[0].price,68);});
test("rating sorting puts the highest sample rating first",()=>{assert.equal(filterProducts(products,"","All","rating")[0].rating,4.9);});
test("subtotal ignores negative and non-finite quantities",()=>{const total=calculateDemoSubtotal([{product:products[0],quantity:2},{product:products[1],quantity:-3},{product:products[2],quantity:Number.NaN}]);assert.equal(total,products[0].price*2);});
test("product slug lookup returns a product or undefined",()=>{assert.equal(getProductBySlug(products,"arc-desk-lamp")?.id,"sample-02");assert.equal(getProductBySlug(products,"missing"),undefined);});
test("sample catalogue has unique stable IDs and slugs",()=>{assert.equal(new Set(products.map(p=>p.id)).size,products.length);assert.equal(new Set(products.map(p=>p.slug)).size,products.length);});
test("every sample product uses a declared category and positive price",()=>{for(const product of products){assert.ok(categories.includes(product.category));assert.ok(product.price>0);}});

test("cart quantity is normalized to a safe integer between 1 and 99",()=>{assert.equal(normalizeCartQuantity(4.8),4);assert.equal(normalizeCartQuantity(0),1);assert.equal(normalizeCartQuantity(150),99);assert.equal(normalizeCartQuantity(Number.NaN),1);});

test("price range filters include correct boundary values",()=>{
 assert.deepEqual(filterProducts(products,"","All","featured","under-25").map((p)=>p.price),[18,22]);
 assert.deepEqual(filterProducts(products,"","All","featured","25-50").map((p)=>p.price),[42,34,26]);
 assert.deepEqual(filterProducts(products,"","All","featured","50-plus").map((p)=>p.price),[68]);
});
