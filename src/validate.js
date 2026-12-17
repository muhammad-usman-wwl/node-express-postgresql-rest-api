// Validation lives in one place, so every route checks input the same way.
function validateTask(body) {
  const errors = [];
  if (typeof body.title !== "string" || body.title.trim().length < 3) {
    errors.push("title is required and needs at least 3 characters");
  }
  if (body.done !== undefined && typeof body.done !== "boolean") {
    errors.push("done must be true or false");
  }
  return errors;
}

module.exports = { validateTask };
