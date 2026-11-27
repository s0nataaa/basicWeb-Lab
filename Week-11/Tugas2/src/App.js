import React, { useState } from "react";

function App() {
  const [time, setTime] = useState("TIME");

  function getTime() {
    let currentTime = new Date().toLocaleTimeString("en-US");
    console.log(currentTime);
    setTime(currentTime);
  }

  return (
    <div className="container">
      <h1>{time}</h1>
      <button onClick={getTime}>Get Time</button>
    </div>
  );
}

export default App;