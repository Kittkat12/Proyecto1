import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface Habit {
  _id?: string;
  id?: string;
  name?: string;
  title?: string;
  description?: string;
  frequency?: "daily" | "weekly" | "monthly";
  goal?: number;
  isActive?: boolean;
  streak?: number;
  completedDates?: string[];
  lastCompletedAt?: string | null;
}

interface HabitsState {
  items: Habit[];
  loading: boolean;
  error: string | null;
}

const initialState: HabitsState = {
  items: [],
  loading: false,
  error: null,
};

const API_URL = "http://localhost:3001/habits";

export const fetchHabits = createAsyncThunk<
  Habit[],
  void,
  { rejectValue: string }
>("habits/fetchHabits", async (_, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Error al obtener hábitos");
    }

    const data = await response.json();

    if (Array.isArray(data)) return data;
    if (Array.isArray(data.habits)) return data.habits;

    return [];
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    return thunkAPI.rejectWithValue(message);
  }
});

export const addHabit = createAsyncThunk<
  Habit,
  { name: string; frequency: "daily" | "weekly" | "monthly"; goal: number },
  { rejectValue: string }
>("habits/addHabit", async (habitData, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(habitData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Error al agregar hábito");
    }

    return data;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    return thunkAPI.rejectWithValue(message);
  }
});



export const markHabitDone = createAsyncThunk<
  Habit,
  string,
  { rejectValue: string }
>("habits/markHabitDone", async (habitId, thunkAPI) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/${habitId}/done`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Error al marcar hábito");
    }

    return data;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido";
    return thunkAPI.rejectWithValue(message);
  }
});

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHabits.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHabits.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchHabits.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error desconocido";
      })
      .addCase(addHabit.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addHabit.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
      })
      .addCase(addHabit.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error desconocido";
      })
      .addCase(markHabitDone.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(markHabitDone.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Error desconocido";
      });
  },
});

export default habitsSlice.reducer;