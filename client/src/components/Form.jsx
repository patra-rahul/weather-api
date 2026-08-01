import React from "react";
import axios from "axios";
import { useState } from "react";
import Card from "./Card";
import DataCard from "./DataCard";

const Form = () => {
  const [location, setLocation] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const [address, setAddress] = useState("");
  const [timezone, setTimezone] = useState("");
  const [description, setDescription] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const [days, setDays] = useState([]);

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
      const daysArr = response.data.days;

      let daysCopy = [...days];
      daysCopy = daysArr;

      setDays(daysCopy);

      setAddress(response.data.address);
      setTimezone(response.data.timezone);
      setDescription(response.data.description);
      setHasSubmitted(true);
    } catch (error) {
      console.error("Failed: ", error.message);
    }
  };

  const resetForm = () => {
    setLocation("");
    setStart("");
    setEnd("");
    setAddress("");
    setTimezone("");
    setDescription("");
    setHasSubmitted(false);
    setDays([]);
  };

  return (
    <>
      <form onSubmit={submitJson} onReset={resetForm}>
        <label htmlFor="location">Location</label>
        <input
          type="text"
          placeholder="location"
          name="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <label htmlFor="start">Start Date</label>
        <input
          type="date"
          name="start"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          required
        />

        <label htmlFor="end">End Date</label>
        <input
          type="date"
          name="end"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          required
        />

        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </form>

      <div className="cards">
        {hasSubmitted && <DataCard address={address} timezone={timezone} />}
        {days.map((day) => (
          <Card
            key={day.datetime}
            date={day.datetime}
            temp={day.temp}
            tempmax={day.tempmax}
            tempmin={day.tempmin}
          />
        ))}
      </div>
    </>
  );
};

export default Form;
