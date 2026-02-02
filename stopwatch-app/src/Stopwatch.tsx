import { useEffect, useState } from "react";
import "./index.css";

function Stopwatch() {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (isRunning) {
      timer = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="stopwatch-container">
      <h1>Stopwatch</h1>
      <h2 className="time-display">
        {minutes}:{seconds < 10 ? "0" + seconds : seconds}
      </h2>
      <div className="buttons">
        <button className="start-btn" onClick={() => setIsRunning(true)} disabled={isRunning}>Start</button>
        <button className="stop-btn" onClick={() => setIsRunning(false)}>Stop</button>
        <button className="reset-btn" onClick={() => setTime(0)}>Reset</button>
      </div>
      

    </div>
  );
}

export default Stopwatch;
