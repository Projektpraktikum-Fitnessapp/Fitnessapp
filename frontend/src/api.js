async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = typeof data?.detail === "string" ? data.detail : res.statusText;
    throw new Error(detail || "Request failed");
  }
  return data;
}

export const getExercises = () => request("/exercises");

export const createExercise = (exercise) =>
  request("/exercises", { method: "POST", body: JSON.stringify(exercise) });
