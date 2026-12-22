
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(10);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;

    if (count === 0) {
      setFinished(true);
      return;
    }

    const timer = setTimeout(() => {
      setCount(count - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, finished]);

  function restartCountdown() {
    setCount(10);
    setFinished(false);
  }

  return (
    <div className="main-container">
      {!finished ? (
        <div className="countdown-box">
          <h1>🎉 New Year Countdown 🎉</h1>
          <p>Get Ready For The New Year!</p>

          <div className="timer">{count}</div>

          <h2>Seconds Remaining</h2>
          <p>A New Beginning Is Coming!</p>
        </div>
      ) : (
        <div className="celebration">
          <h1>🎆 Happy New Year 2027 🎆</h1>
          <h2>Welcome to a New Beginning!</h2>
          <p>May this year bring happiness and success!</p>
          <div className="fireworks">🎇 🎊 🥳 🎉 🎇</div>

          <button onClick={restartCountdown}>
            Restart Countdown
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
