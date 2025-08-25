import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(5);
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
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
