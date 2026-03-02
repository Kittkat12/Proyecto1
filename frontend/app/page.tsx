"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHabits } from "@/features/habits/habitsSlice";
import type { AppDispatch, RootState } from "@/lib/store";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.habits
  );

  useEffect(() => {
    dispatch(fetchHabits());
  }, [dispatch]);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Mis hábitos</h1>

      {loading && <p>Cargando hábitos...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && items.length === 0 && (
        <p>No hay hábitos registrados.</p>
      )}

      <ul className="space-y-2 mt-4">
        {items.map((habit) => (
          <li key={habit._id || habit.id} className="border rounded p-3">
            <p className="font-semibold">
              {habit.name || habit.title || "Hábito sin nombre"}
            </p>
            {habit.description && (
              <p className="text-sm text-gray-600">{habit.description}</p>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}