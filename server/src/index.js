import express from "express";
import dotenv from "dotenv";
process.loadEnvFile();
const app = express();
const Port = process.env.PORT;

app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(Port, () => {
  console.log(`App started at port: ${Port}`);
});
