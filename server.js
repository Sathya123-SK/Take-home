const express = require("express");
const path = require("path");
const movies = require("./movies_metadata.json");
const app = express();
app.get("/api/ping", (req, res) => {
  res.send("pong!");
});
app.get("/api/movies", (req, res) => {
  res.json({ data: movies });
});
  res.json(movie);
let port;
if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;

  app.use(express.static(path.join(__dirname, "../build")));

  app.get("*", (req, res) => {
    res.sendFile(
      path.join(__dirname, "../build", "index.html")
    );
  });
} else {
  port = 3001;
}
const listener = app.listen(port, () => {
  console.log(
    "Express server running on port",
    listener.address().port
  );
});