
import { useState, useEffect } from "react";

function BakeTimer() {
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (running === false) {
      return;
    }

    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
    }
  }, [secondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const time =
    mins + ":" + (secs < 10 ? "0" : "") + secs;

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>Oven Timer</h2>

      <h1>{time}</h1>

      {secondsLeft === 0 && (
        <h3>Ding! Your bake is ready.</h3>
      )}

      <button
        onClick={() => setRunning(!running)}
        disabled={secondsLeft === 0}
      >
        {running ? "Pause" : "Start"}
      </button>

      {" "}

      <button
        onClick={() => {
          setRunning(false);
          setSecondsLeft(10);
        }}
      >
        Reset
      </button>

      {" "}

      <button
        onClick={() => setSecondsLeft(secondsLeft + 10)}
      >
        +10 s
      </button>
    </div>
  );
}

export default BakeTimer;
