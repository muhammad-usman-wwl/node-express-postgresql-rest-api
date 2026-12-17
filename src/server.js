const express = require("express");
const tasksRouter = require("./routes/tasks");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/tasks", tasksRouter);

// Unknown route: answer with JSON, not an HTML error page.
app.use((req, res) => {
  res.status(404).json({ error: "route not found" });
});

// One error handler for the whole API. Bad ids from Postgres (22P02)
// become a clean 400 instead of a crash or a leaked stack trace.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.code === "22P02") {
    return res.status(400).json({ error: "id must be a number" });
  }
  console.error(err);
  res.status(500).json({ error: "something went wrong" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`tasks API listening on http://localhost:${PORT}`);
});
