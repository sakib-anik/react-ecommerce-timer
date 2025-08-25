import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // Initialize count from localStorage
  if (!localStorage.getItem("count")) {
    localStorage.setItem("count", 300);
  }
  const [count, setCount] = useState(Number(localStorage.getItem("count")));

  // target time: today 7:10 AM
  const targetTime = new Date();
  targetTime.setHours(19, 50, 0, 0);

  useEffect(() => {
    let intervalId;
    let timeoutId;

    const delay = targetTime.getTime() - Date.now();

    if (delay > 0) {
      // Wait until 7:10
      timeoutId = setTimeout(() => {
        intervalId = startCountdown();
      }, delay);
    } else {
      // If already past 7:10, start immediately
      intervalId = startCountdown();
    }

    function startCountdown() {
      return setInterval(() => {
        setCount((prev) => {
          if (prev <= 0) {
            clearInterval(intervalId);
            return 0;
          }
          const newVal = prev - 1;
          localStorage.setItem("count", newVal);
          return newVal;
        });
      }, 1000);
    }

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, []);

  const min = Math.floor(count / 60);
  const sec = String(count % 60).padStart(2, "0");

  return (
    <h1>
      {min}:{sec}
    </h1>
  );
}

export default App;
