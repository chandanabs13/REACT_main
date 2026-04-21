import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

// const heading = React.createElement("h1", { id: "heading" }, "THIS IS REACT MAIN FILE");
// console.log(heading);

// JSX
// const jsxHeadiding = <h1 id="heading">THIS IS REACT MAIN FILE USING JSX</h1>;
// console.log(jsxHeadiding);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(jsxHeadiding);
const Title = function () {
  return <h1 id="title">THIS IS REACT Title USING FUNCTION COMPONENT</h1>;
};
// component inside component = component composition
const Heading = () => {
  return (
    <div>
      <Title />
      <h1 id="heading">THIS IS REACT Heading USING FUNCTION COMPONENT</h1>
    </div>
  );
};

// react element  inside component

const title1 = <h1>This is title 1</h1>;
const Heading1 = () => {
  return (
    <div>
      {title1}
      <h1>This is heading 1</h1>
    </div>
  );
};

// component inside react element

const Heading2 = () => {
  return <h1>This is heading 2</h1>;
};
const title3 = (
  <div>
    <h1>This is title 3</h1>
    <Heading2 />
    {/* a componnet is js function at the end so you can call function like this also below you can refer it  */}
    {Heading()}
  </div>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(title3);
