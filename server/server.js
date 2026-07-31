import express from "express";
import cors from "cors";
import route from "./src/weather.route.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    msg: "Hello there from backend",
  });
});

app.use("/api", route);

app.listen(8080, () => {
  console.log("Server listening on port 8080....");
});
