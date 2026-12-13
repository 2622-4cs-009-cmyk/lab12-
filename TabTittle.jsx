import { useState, useEffect } from "react";

function TabTittle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = count === 0
      ? "Bake Box"
      : `Bake Box (${count})`;

    console.log("title updated");
  }, [count]);

  return (
    <div>
      <h1>Tab Title Counter</h1>
      <h2>Cart Items: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Add to cart
      </button>

      <button onClick={() => setCount(0)}>
        Clear
      </button>
    </div>
  );
}

export default TabTittle;