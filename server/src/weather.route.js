import { Router } from "express";
import dotenv from "dotenv";
dotenv.config();
import axios from "axios";
import { Redis } from "ioredis";

const route = Router();
const redis = new Redis("redis://localhost:6379");

function weatherKey(location,start,end) {
  return `weather:${location}:${start}:${end}`;
}

route.post("/weather", async (req, res) => {
  try {
    const { location, start, end } = req.body;

    const getWeather = await redis.get(weatherKey(location,start,end));
    if (getWeather) {
      console.log('Cache Hit.....')
      return res.send(JSON.parse(getWeather));
    }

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

    await redis.set(
      weatherKey(location,start,end),
      JSON.stringify(weather),
    );
    console.log('Cache Miss.....')
    return res.json(weather);
  } catch (error) {
    console.error(error.message);
  }
});

export default route;
