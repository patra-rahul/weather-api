import React from "react";
import axios from "axios";
import { useState } from "react";

const App = () => {
  const [data, setData] = useState("");
  const ApiCall = async () => {
    const response = await axios.get("http://localhost:8080");
    setData(response.data.msg);
  };
  return (
    <>
      <button onClick={ApiCall}>Make API Call</button>
      <h1>{data}</h1>
    </>
  );
};

export default App;
