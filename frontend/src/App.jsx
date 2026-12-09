import { useEffect, useState } from "react";
import { createExercise, getExercises } from "./api.js";
import "./App.css";

export default function App() {
  const [exercises, setExercises] = useState([]);
  const [name, setName] = useState("");
  const [muscleGroup, setMuscleGroup] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    getExercises().then(setExercises).catch((e) => setError(e.message));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    try {
      const created = await createExercise({ name, muscle_group: muscleGroup });
      setExercises((prev) => [...prev, created]);
      setName("");
      setMuscleGroup("");
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main>
      <h1>Fitnessapp</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Übung (z.B. Kniebeuge)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Muskelgruppe (z.B. Beine)"
          value={muscleGroup}
          onChange={(e) => setMuscleGroup(e.target.value)}
          required
        />
        <button type="submit">Hinzufügen</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul>
        {exercises.map((ex) => (
          <li key={ex.id}>
            <strong>{ex.name}</strong> <span>{ex.muscle_group}</span>
          </li>
        ))}
      </ul>
      {exercises.length === 0 && !error && <p>Noch keine Übungen vorhanden.</p>}
    </main>
  );
}
