// Normalizes one line of program output so formatting differences between
// languages (e.g. "[ 5, 4 ]" vs "[5,4]") don't count as wrong answers.
export const normalizeLine = (line) =>
  line
    .trim()
    .replace(/\[\s+/g, "[")
    .replace(/\s+\]/g, "]")
    .replace(/\s*,\s*/g, ",");

// Splits output into its non-empty, normalized lines.
export const toLines = (output) =>
  (output || "")
    .split("\n")
    .map(normalizeLine)
    .filter((line) => line.length > 0);

export const normalizeOutput = (output) => toLines(output).join("\n");
