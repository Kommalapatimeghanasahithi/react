import React from "react";

const ChildComp = (props) => {
  return (
    <div>
      <h2>Hello from Child</h2>
      <p>Message from parent: {props.message}</p>
    </div>
  );
};

export default ChildComp;
