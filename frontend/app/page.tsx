"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addHabit, fetchHabits, markHabitDone } from "@/features/habits/habitsSlice";
import type { AppDispatch, RootState } from "@/lib/store";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.habits
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [habitName, setHabitName] = useState("");
  const [habitFrequency, setHabitFrequency] = useState<"daily" | "weekly" | "monthly">("daily");
  const [habitGoal, setHabitGoal] = useState(1);
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
      dispatch(fetchHabits());
    }
  }, [dispatch]);

  const handleAuth = async (e: React.FormEvent) => {
  e.preventDefault();
  setAuthError("");

  try {
    const endpoint = isRegisterMode
      ? "http://localhost:3001/users/register"
      : "http://localhost:3001/users/login";

    const bodyData = isRegisterMode
      ? { name: "Katherine", email, password }
      : { email, password };

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bodyData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Error de autenticación");
    }

    if (isRegisterMode) {
      setIsRegisterMode(false);
      setAuthError("Usuario creado. Ahora inicia sesión.");
      setPassword("");
      return;
    }

    localStorage.setItem("token", data.token);
    setIsLoggedIn(true);
    setEmail("");
    setPassword("");
    dispatch(fetchHabits());
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    setAuthError(message);
  }
};


const handleAddHabit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!habitName.trim()) {
    return;
  }

  await dispatch(
    addHabit({
      name: habitName,
      frequency: habitFrequency,
      goal: habitGoal,
    })
  );

  setHabitName("");
  setHabitFrequency("daily");
  setHabitGoal(1);
};

  const handleDone = (habitId: string) => {
    dispatch(markHabitDone(habitId));
  };

  const getProgressPercentage = (streak: number = 0) => {
    const percentage = (streak / 66) * 100;
    return Math.min(percentage, 100);
  };

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-slate-100 px-6 py-10">
        <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-lg">
          <h1 className="mb-6 text-3xl font-bold text-slate-800">
  {isRegisterMode ? "Registrarse" : "Iniciar sesión"}
</h1>

          {authError && (
            <p className="mb-4 text-sm text-red-600">{authError}</p>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Correo
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none"
                placeholder="********"
              />
            </div>

            <button
  type="submit"
  className="w-full rounded-xl bg-slate-800 px-6 py-3 font-medium text-white transition hover:bg-slate-700"
>
  {isRegisterMode ? "Crear cuenta" : "Entrar"}
</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-4xl font-bold text-slate-800">Mis hábitos</h1>
      
<form onSubmit={handleAddHabit} className="mb-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
  <h2 className="mb-4 text-xl font-semibold text-slate-800">Agregar hábito</h2>

  <div className="grid gap-4 md:grid-cols-3">
    <div className="md:col-span-1">
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Nombre
      </label>
      <input
        type="text"
        value={habitName}
        onChange={(e) => setHabitName(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none"
        placeholder="Ej. Leer 10 minutos"
      />
    </div>

    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Frecuencia
      </label>
      <select
        value={habitFrequency}
        onChange={(e) =>
          setHabitFrequency(
            e.target.value as "daily" | "weekly" | "monthly"
          )
        }
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none"
      >
        <option value="daily">Diario</option>
        <option value="weekly">Semanal</option>
        <option value="monthly">Mensual</option>
      </select>
    </div>

    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700">
        Meta
      </label>
      <input
        type="number"
        min="1"
        value={habitGoal}
        onChange={(e) => setHabitGoal(Number(e.target.value))}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none"
      />
    </div>
  </div>

  <button
    type="submit"
    className="mt-4 rounded-xl bg-slate-800 px-6 py-3 font-medium text-white transition hover:bg-slate-700"
  >
    Agregar hábito
  </button>
</form>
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
                Racha actual:{" "}
                <span className="font-semibold">{habit.streak ?? 0}</span> día(s)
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
