
import { useState, useEffect } from "react";

function EffectLab() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("A: after every draw");
  });

  useEffect(() => {
    console.log("B: once");
  }, []);

  useEffect(() => {
    console.log("C: count is " + count);
  }, [count]);

  return (
    <div>
      <h1>Effect Warm-up</h1>

      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>

      <br /><br />

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
    </div>
  );
}

export default EffectLab;
