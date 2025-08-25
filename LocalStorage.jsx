import { useEffect, useState } from "react";
import "./App.css";

function App() {
  if (!localStorage.getItem("count")) {
    localStorage.setItem("count", 300);
  }
  const [count, setCount] = useState(Number(localStorage.getItem("count")));
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        const newVal = prev - 1;
        localStorage.setItem("count", newVal);
        return newVal;
      });
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);
  let min = parseInt(count / 60);
  let sec = String(count % 60).padStart(2, "0");

  return (
    <>
      {min}:{sec}
    </>
  );
}

export default App;
