import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/products";
import { restoreDemoCart,serializeDemoCart } from "../src/lib/cart-storage";

test("restores only known products and valid quantities",()=>{
 const raw=JSON.stringify([
  {productId:"sample-01",quantity:2},
  {productId:"unknown",quantity:1},
  {productId:"sample-02",quantity:-4},
  {productId:"sample-03",quantity:1.5}
 ]);
 const cart=restoreDemoCart(raw,products);
 assert.equal(cart.length,1);
 assert.equal(cart[0].product.id,"sample-01");
 assert.equal(cart[0].quantity,2);
});

test("merges duplicate product lines and caps quantities",()=>{
 const raw=JSON.stringify([
  {productId:"sample-01",quantity:80},
  {productId:"sample-01",quantity:40}
 ]);
 const cart=restoreDemoCart(raw,products);
 assert.equal(cart.length,1);
 assert.equal(cart[0].quantity,99);
});

test("invalid stored JSON returns an empty cart",()=>{
 assert.deepEqual(restoreDemoCart("{invalid",products),[]);
});

test("cart serialization stores IDs and quantities, not product copies",()=>{
 const value=serializeDemoCart([{product:products[0],quantity:3}]);
 assert.equal(value,JSON.stringify([{productId:"sample-01",quantity:3}]));
});
