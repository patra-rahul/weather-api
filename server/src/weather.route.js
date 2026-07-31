import { Router } from "express";
import dotenv from "dotenv";
dotenv.config();
import axios from 'axios';

const route = Router();

route.post("/weather", async (req, res) => {
  try {
    const { location, start, end } = req.body;

    const response = await axios.get(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${start}/${end}`,
      {
        params: {
          key: process.env.WEATHER_API_KEY,
        },
      },
    );

    const data = response.data;

    const weather = {
      address: data.address,
      timezone: data.timezone,
      description: data.description,
      days: [],
    };

    data.days.forEach((day) => {
      weather.days.push({
        datetime: day.datetime,
        tempmax: day.tempmax,
        tempmin: day.tempmin,
        temp: day.temp,
      });
    });

    res.send(weather);
  } catch (error) {
    console.error(error.message);
  }
});

export default route;