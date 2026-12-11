import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/products";
import { calculateDemoSubtotal,filterProducts,getProductBySlug } from "../src/lib/catalog";
test("search is case-insensitive",()=>{const result=filterProducts(products,"WIRELESS","All");assert.equal(result.length,1);assert.equal(result[0].id,"sample-01");});
test("category filter returns matching items",()=>{const result=filterProducts(products,"","Tech");assert.equal(result.length,2);assert.ok(result.every((p)=>p.category==="Tech"));});
test("price sorting works in both directions",()=>{assert.equal(filterProducts(products,"","All","price-low")[0].price,18);assert.equal(filterProducts(products,"","All","price-high")[0].price,68);});
test("subtotal ignores negative and non-finite quantities",()=>{const total=calculateDemoSubtotal([{product:products[0],quantity:2},{product:products[1],quantity:-3},{product:products[2],quantity:Number.NaN}]);assert.equal(total,products[0].price*2);});
test("product slug lookup returns a product or undefined",()=>{assert.equal(getProductBySlug(products,"arc-desk-lamp")?.id,"sample-02");assert.equal(getProductBySlug(products,"missing"),undefined);});
