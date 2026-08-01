# Weather App

<img width="1468" height="759" alt="Screenshot 2026-08-01 at 12 45 13 PM" src="https://github.com/user-attachments/assets/fd58ba6f-642b-403c-924d-b7713dba2f54" />

<img width="1468" height="759" alt="Screenshot 2026-08-01 at 12 45 27 PM" src="https://github.com/user-attachments/assets/270340f9-4e0e-4408-bcbb-886a93fee715" />


Watch <a href="https://youtu.be/yha1L-CUoZQ" target="_blank">Demo Here</a>

A basic weather application that lets users search for weather data by location and date range. The app uses a React frontend, an Express backend, and Redis caching for faster repeated requests.

## Features

- Search weather data by location and date range
- Display weather summary information
- Render daily weather cards for the selected period
- Cache weather responses with Redis to reduce repeated API calls
- Dark-themed, polished UI for a modern experience

## Project Structure

- client/ - React + Vite frontend
- server/ - Express backend API

## Tech Stack

### Frontend
- React
- Vite
- Axios

### Backend
- Node.js
- Express
- Axios
- Redis
- dotenv

## Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Redis running locally on port 6379

## Environment Setup

Create a `.env` file inside the server directory and add your weather API key:

```env
WEATHER_API_KEY=your_weather_api_key_here
```

You can obtain a weather API key from Visual Crossing Weather.

## Installation

1. Install frontend dependencies:

```bash
cd client
npm install
```

2. Install backend dependencies:

```bash
cd ../server
npm install
```

## Running the Application

### Start Redis

If Redis is not already running, start it locally:

```bash
redis-server
```

### Start the backend server

```bash
cd server
node server.js
```

The backend server will run on:

```bash
http://localhost:8080
```

### Start the frontend

In a new terminal:

```bash
cd client
npm run dev
```

The frontend will usually open at:

```bash
http://localhost:5173
```

## API Endpoints

### POST /api/weather

Sends weather query data and returns weather results for the given location and date range.

Request body:

```json
{
  "location": "London",
  "start": "2026-07-29",
  "end": "2026-07-31"
}
```

## Notes

- The backend caches results in Redis using the request parameters as the cache key.
- If Redis is unavailable, the app may still attempt to process requests but slower, because it stores the incoming response from third-party API into the redis server as well as render it into the frontend. (It will miss the cache)
- But the next time you try to send the same request using the form, it will render immediately as it will hit the cache.
- The app may produce insignificant data if you enter a non-existent location as it is mostly handled by the Third-Party API and not our API.

Thank you for consideration
Project Link: <a href="https://roadmap.sh/projects/weather-api-wrapper-service">Click Here</a>
