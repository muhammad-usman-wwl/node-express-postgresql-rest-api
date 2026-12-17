const express = require("express");
const pool = require("../db");
const { validateTask } = require("../validate");

const router = express.Router();

// GET /tasks - list every task, newest first
router.get("/", async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, done, created_at FROM tasks ORDER BY id DESC"
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// GET /tasks/:id - one task, or a clean 404
router.get("/:id", async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT * FROM tasks WHERE id = $1", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "task not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /tasks - validate first, then insert with parameters ($1, $2).
// Parameters are what stop SQL injection. Never glue strings into SQL.
router.post("/", async (req, res, next) => {
  const errors = validateTask(req.body || {});
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  try {
    const { rows } = await pool.query(
      "INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING *",
      [req.body.title.trim(), req.body.done ?? false]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// PATCH /tasks/:id - update title and/or done
router.patch("/:id", async (req, res, next) => {
  const body = req.body || {};
  if (body.title !== undefined || body.done !== undefined) {
    const errors = validateTask({
      title: body.title ?? "unchanged title",
      done: body.done,
    });
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }
  }
  try {
    const { rows } = await pool.query(
      `UPDATE tasks
          SET title = COALESCE($1, title),
              done  = COALESCE($2, done)
        WHERE id = $3
        RETURNING *`,
      [body.title?.trim() ?? null, body.done ?? null, req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "task not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /tasks/:id - 204 means: done, nothing to send back
router.delete("/:id", async (req, res, next) => {
  try {
    const { rowCount } = await pool.query("DELETE FROM tasks WHERE id = $1", [
      req.params.id,
    ]);
    if (rowCount === 0) {
      return res.status(404).json({ error: "task not found" });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
