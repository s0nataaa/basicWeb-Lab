import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [perClick, setPerClick] = useState(1);
  const [prevPrice, setPrevPrice] = useState(25);
  const [price, setPrice] = useState(25);

  function increase() {
    setCount(count + perClick);
  }

  function decrease() {
    setCount(count - 1);
  }

  function buyUpgrade() {
    if (count < price) return;

    setCount(count - price);
    setPerClick(perClick + 1);

    setPrevPrice(price);
    setPrice(prevPrice + price);
  }

  function reset() {
    setCount(0);
    setPerClick(1);
    setPrevPrice(25);
    setPrice(25);
  }

  return (
    <div className="container">
      <h1>{count}</h1>
      <p className="info">+{perClick} / Click</p>

      <div>
        <button onClick={decrease}>-1</button>
        <button onClick={increase}>+{perClick}</button>
      </div>

      <div className="shop">
        <button
          className="upgrade"
          onClick={buyUpgrade}
          disabled={count < price}
        >
          Upgrade +{perClick + 1} / Click ({price} Clicks)
        </button>
      </div>

      <button className="reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default App;