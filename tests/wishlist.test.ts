import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/products";
import { restoreWishlist, serializeWishlist, toggleWishlistItem } from "../src/lib/wishlist-storage";

test("wishlist restores only unique IDs present in the current catalogue", () => {
  assert.deepEqual(restoreWishlist(JSON.stringify(["sample-01", "missing", "sample-01", 4]), products), ["sample-01"]);
});

test("wishlist safely handles invalid or malformed storage", () => {
  assert.deepEqual(restoreWishlist("{bad json", products), []);
  assert.deepEqual(restoreWishlist(JSON.stringify({ id: "sample-01" }), products), []);
  assert.deepEqual(restoreWishlist(null, products), []);
});

test("wishlist toggles a saved item on and off", () => {
  assert.deepEqual(toggleWishlistItem([], "sample-01"), ["sample-01"]);
  assert.deepEqual(toggleWishlistItem(["sample-01", "sample-02"], "sample-01"), ["sample-02"]);
});

test("wishlist serialization removes unknown and duplicate IDs", () => {
  assert.equal(serializeWishlist(["sample-02", "sample-02", "unknown"], products), JSON.stringify(["sample-02"]));
});
