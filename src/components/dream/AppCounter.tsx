import React from "react";
import Counter from "./Counter";

export default function AppCounter() {
  const [count, setCount] = React.useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <div>
        Total Count: {count} {count > 10 ? "GOOD" : ""}
      </div>
      <div>
        <Counter total={count} onClick={handleClick} />
        <Counter total={count} onClick={handleClick} />
      </div>
    </div>
  );
}
