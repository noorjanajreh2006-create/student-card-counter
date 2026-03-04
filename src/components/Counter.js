import React from "react";

function Counter(props) {
  return (
    <button className="btn btn-primary" onClick={props.onIncrease}>
      Increase
    </button>
  );
}

export default Counter;