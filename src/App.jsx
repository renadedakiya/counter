import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <h1> Welcome To Your Counter App </h1>
      <h2>   Your Count</h2>

      <p className="counter">{count}</p>

      {/* Conditional Rendering */}
      {count > 10 && (
        <p className="warning">
          ⚠ Warning: Counter value exceeded the limit of 10!
        </p>
      )}

      <div className="buttons">
        <button onClick={increase}>
          Increase
        </button>

        <button
          onClick={decrease}
          disabled={count === 0}
        >
          Decrease
        </button>

        <button onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;