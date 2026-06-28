import { useState, useEffect } from "react";

// A small, self-contained counter. It does not need any props
// because nothing outside it depends on the count.
function Counter() {
  const [count, setCount] = useState(0);

  // Just to demonstrate useEffect reacting to a state change,
  // this logs every time the count updates.
  useEffect(() => {
    console.log("Count changed to", count);
  }, [count]);

  return (
    <div className="counter">
      <button onClick={() => setCount((c) => c - 1)}>-</button>
      <span className="counter-value">{count}</span>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <button className="reset-button" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
