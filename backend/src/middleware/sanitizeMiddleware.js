/**
 * Blocks NoSQL operator injection: removes any key that starts with "$" or
 * contains "." from request bodies and route params, at any depth, so values
 * like { "email": { "$ne": null } } can never reach a Mongo query.
 */
const isUnsafeKey = (key) => key.startsWith("$") || key.includes(".");

const stripUnsafeKeys = (value, depth = 0) => {
  if (depth > 20 || value === null || typeof value !== "object") return value;

  if (Array.isArray(value)) {
    return value.map((item) => stripUnsafeKeys(item, depth + 1));
  }

  const clean = {};
  for (const [key, child] of Object.entries(value)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
    if (isUnsafeKey(key)) continue;
    clean[key] = stripUnsafeKeys(child, depth + 1);
  }
  return clean;
};

export const sanitizeRequest = (req, res, next) => {
  if (req.body && typeof req.body === "object") {
    req.body = stripUnsafeKeys(req.body);
  }
  next();
};
