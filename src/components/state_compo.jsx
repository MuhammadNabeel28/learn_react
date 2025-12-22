import { useState } from "react";
import Counter from "./counter_compo";

function State() {
  const [fruit, setFruit] = useState("Mango");
 

  const handleChangeFruit = () => {
    if (fruit == "Apple") {
      setFruit("Mango");
    } else {
      setFruit("Apple");
    }
  };

  return (
    <div>
      <h1>State In React Js</h1>
      <h1>Fruit is: {fruit}</h1>
      <button onClick={handleChangeFruit}>Change Fruit Name </button>

      <Counter />
    </div>
  );
}

export default State;
