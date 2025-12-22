import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [rCounter, setRCounter] = useState(20);

  return (
    <div>
      <h1>Counter: {count}</h1>
      <h1>Revers Counter: {rCounter}</h1>
      <button onClick={() => setCount(count + 1)}>Update Counter</button>
      <button onClick={() => setRCounter(rCounter - 1)}>
        Update Revers Counter
      </button>
    </div>
  );

  const increment = () => {
    setCount(count + 1);
  };
};

export default Counter;
