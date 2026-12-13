import { useState, useEffect } from "react";

function BakeTimer() {
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setRunning(false);
          console.log("Ding! Baking complete!");
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  function resetTimer() {
    setRunning(false);
    setSecondsLeft(10);
  }

  function addTime() {
    setSecondsLeft((prev) => prev + 10);
  }

  return (
    <div>
      <h1>Oven Timer</h1>

      <h2>{secondsLeft} seconds left</h2>

      <button onClick={() => setRunning(true)}>
        Start
      </button>

      <button onClick={() => setRunning(false)}>
        Pause
      </button>

      <button onClick={resetTimer}>
        Reset
      </button>

      <button onClick={addTime}>
        +10 Seconds
      </button>
    </div>
  );
}

export default BakeTimer;