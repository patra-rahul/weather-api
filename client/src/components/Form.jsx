import React from "react";
import axios from "axios";
import { useState } from "react";
import Card from "./Card";

const Form = () => {
  const [location, setLocation] = useState("");
  const [start, setStart] = useState();
  const [end, setEnd] = useState();

  const formState = {
    location: location,
    start: start,
    end: end,
  };

  const submitJson = async (e) => {
    try {
      e.preventDefault();
      const response = await axios.post(
        "http://localhost:8080/api/weather",
        formState,
      );
      console.log("Form data sent", response.data);
    } catch (error) {
      console.error("Failed: ", error.message);
    }
  };

  const recieveJson = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/weather");
      console.log(response.data);
      setLocation("");
      setStart("");
      setEnd("");
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <>
      <form onSubmit={submitJson}>
        <label htmlFor="location">Location</label>
        <input
          type="text"
          placeholder="location"
          name="location"
          onChange={(e) => setLocation(e.target.value)}
        />

        <label htmlFor="start">Start Date</label>
        <input
          type="date"
          name="start"
          onChange={(e) => setStart(e.target.value)}
        />

        <label htmlFor="end">End Date</label>
        <input
          type="date"
          name="end"
          onChange={(e) => setEnd(e.target.value)}
        />

        <button type="submit">Submit</button>

        <button type="reset">Reset</button>
      </form>

      <Card date="dkhskdhs"/>
    </>
  );
};

export default Form;
