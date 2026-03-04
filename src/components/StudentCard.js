import React, { useState } from "react";
import Counter from "./Counter";

function StudentCard(props) {

  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  return (
    <div className="card text-center" style={{ width: "18rem", margin: "auto" }}>
      <div className="card-body">

        <h5 className="card-title">
          {props.name}
        </h5>

        <p className="card-text">
          Count: {count}
        </p>

        <Counter onIncrease={increaseCount} />

      </div>
    </div>
  );
}

export default StudentCard;