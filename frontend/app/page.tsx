"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHabits, markHabitDone } from "@/features/habits/habitsSlice";
import type { AppDispatch, RootState } from "@/lib/store";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.habits
  );

  useEffect(() => {
    dispatch(fetchHabits());
  }, [dispatch]);
const handleDone = (habitId: string) => {
  dispatch(markHabitDone(habitId));
};
const getProgressPercentage = (streak: number = 0) => {
  const percentage = (streak / 66) * 100;
  return Math.min(percentage, 100);
};
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-4xl font-bold text-slate-800">Mis hábitos</h1>

{error && <p className="mb-4 text-red-600">Error: {error}</p>}

        {!loading && !error && items.length === 0 && (
  <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
    <p className="text-lg font-medium text-slate-700">
      No hay hábitos registrados.
    </p>
    <p className="mt-2 text-sm text-slate-500">
      Agrega hábitos para comenzar a dar seguimiento a tu progreso.
    </p>
    <div className="mx-auto mt-5 max-w-md">
  <div className="mb-2 flex items-center justify-between text-sm">
    <span className="font-medium text-slate-600">Progreso</span>
    <span className="text-slate-500">20%</span>
  </div>

  <div className="h-3 w-full overflow-hidden rounded-full bg-red-200">
    <div className="h-full w-1/5 rounded-full bg-yellow-400"></div>
  </div>
</div>
<button
  type="button"
  className="mt-6 rounded-xl bg-slate-800 px-6 py-3 font-medium text-white transition hover:bg-slate-700"
>
  Done
</button>
  </div>
)}

        <ul className="mt-4 space-y-2">
          {items.map((habit) => (
            <li
              key={habit._id || habit.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-md"
            >
              <p className="text-lg font-semibold text-slate-800">
                {habit.name || habit.title || "Hábito sin nombre"}
              </p>

              {habit.description && (
                <p className="mt-2 text-sm text-gray-600">
                  {habit.description}
                </p>
              )}
              <p className="mt-3 text-sm text-slate-600">
  Racha actual: <span className="font-semibold">{habit.streak ?? 0}</span> día(s)
</p>
<div className="mt-4">
  <div className="mb-2 flex items-center justify-between text-sm">
    <span className="font-medium text-slate-600">Progreso</span>
    <span className="text-slate-500">
      {Math.round(getProgressPercentage(habit.streak ?? 0))}%
    </span>
  </div>

  <div className="h-3 w-full overflow-hidden rounded-full bg-red-200">
    <div
      className="h-full rounded-full bg-yellow-400"
      style={{ width: `${getProgressPercentage(habit.streak ?? 0)}%` }}
    />
  </div>
</div>
              <button
  type="button"
  onClick={() => {
    const habitId = habit._id || habit.id;
    if (habitId) handleDone(habitId);
  }}
  className="mt-4 rounded-xl bg-slate-800 px-4 py-2 font-medium text-white transition hover:bg-slate-700"
>
  Done
</button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}