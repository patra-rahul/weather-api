import React from "react";
import Form from "./components/Form";

const App = () => {
  return (
    <>
      <div className="master">
        <h1>Weather API</h1>
        <Form />
        <footer>
          Made with &hearts; by{" "}
          <a href="https://github.com/patra-rahul" target="_blank">
            Rahul Patra
          </a>
        </footer>
      </div>
    </>
  );
};

export default App;
