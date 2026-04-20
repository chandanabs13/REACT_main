import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const heading = React.createElement("h1", { id: "heading" }, "THIS IS REACT MAIN FILE");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
