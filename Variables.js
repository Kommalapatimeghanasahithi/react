import { useState } from "react";

const Variables = () => {
  const [data, setData] = useState(0);

  const handleCalc = (operator) => {
    if (operator === "+") {
      setData(data + 1);
    } else if (operator === "-") {
      setData(data - 1);
    }
  };

  return (
    <>
      <button onClick={() => handleCalc("+")}>+</button>
      <button onClick={() => handleCalc("-")}>-</button>
      <h1>Result:{data}</h1>
    </>
  );
};

export default Variables;
