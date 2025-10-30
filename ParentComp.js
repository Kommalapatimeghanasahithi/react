import React from "react";
import ChildComp from "./ChildComp";

const ParentComp = () => {
  const parentMessage = "I am your parent!";

  return (
    <div>
      <h1>Hello from Parent</h1>
      <ChildComp message={parentMessage} />
    </div>
  );
};

export default ParentComp;
