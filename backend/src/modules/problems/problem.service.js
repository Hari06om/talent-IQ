import { PROBLEMS } from "../../data/problemsData.js";
import { ApiError } from "../../utils/ApiError.js";

export const getAllProblems = () => {
  return Object.entries(PROBLEMS).map(([id, p]) => ({
    id,
    ...p,
  }));
};

export const getProblemById = (id) => {
  const problem = Object.hasOwn(PROBLEMS, id) ? PROBLEMS[id] : null;
  if (!problem) {
    throw new ApiError(404, `Problem '${id}' not found`);
  }
  return { id, ...problem };
};
