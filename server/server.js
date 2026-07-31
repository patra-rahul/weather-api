import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/", (req, res) => {
  res.json({
    msg: "Hello there from backend",
  });
});

app.listen(8080, () => {
  console.log("Server listening on port 8080....");
});
