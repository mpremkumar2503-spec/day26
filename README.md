Difference between useEffect and useMemo
Hook	            Purpose
useEffect	        Run side effects after render
useMemo	           Memoize expensive values

Example:
useEffect(() => {
  console.log("Component mounted");
}, []);

const value = useMemo(() => num * 2, [num]);Difference between useMemo and useCallback
Hook            	Returns
useMemo	          Memoized value
useCallback	      Memoized function
Example:

const memoValue = useMemo(() => num * 2, [num]);

const memoFunction = useCallback(() => {
  console.log(num);
},[num]);


What happens if you don’t provide a dependency array?

The hook will run on every render.

Example:

useEffect(() => {
  console.log("Runs every render");
});

This can cause:

unnecessary work

performance issues

infinite loops (if state updates inside effect)

When does useMemo recompute its value?

useMemo recomputes only when a dependency changes.

Example:

const total = useMemo(() => {
  return items.reduce((sum, item) => sum + item.price, 0);
}, [items]);

If items changes → recompute
If not → reuse cached value

How does useCallback prevent unnecessary child re-renders?

React compares function references.

Without useCallback:

<Child onClick={() => setCount(count + 1)} />

Each render creates a new function, causing the child to re-render.

With useCallback:

const handleClick = useCallback(() => {
  setCount(count + 1);
}, [count]);

<Child onClick={handleClick} />

Now the child receives the same function reference, preventing unnecessary re-renders.

Can we perform API calls inside useMemo or useCallback?

No.

API calls are side effects.

Side effects must be handled inside useEffect.

Correct example:

useEffect(() => {
  fetch("/api/products")
    .then(res => res.json())
    .then(data => setProducts(data));
}, []);

useMemo and useCallback are only for memoization, not side effects.

Real-time scenario using all three hooks

Example: E-commerce product list

We use:

useEffect → fetch products

useMemo → filter products

useCallback → handle add to cart

Example:

import { useState, useEffect, useMemo, useCallback } from "react";

function Products() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const addToCart = useCallback((product) => {
    console.log("Added:", product);
  }, []);

  return (
    <div>

      <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.map(p => (
        <div key={p.id}>
          {p.title}

          <button onClick={() => addToCart(p)}>
            Add to Cart
          </button>

        </div>
      ))}

    </div>
  );
}