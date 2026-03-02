import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export interface Habit {
  _id?: string;
  id?: string;
  name?: string;
  title?: string;
  description?: string;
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

// ✅ Tu backend corre en 3001 y tu ruta es /habits
const API_URL = "http://localhost:3001/habits";

export const fetchHabits = createAsyncThunk<
  Habit[],
  void,
  { rejectValue: string }
>("habits/fetchHabits", async (_, thunkAPI) => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Error al obtener hábitos");
    }

    const data = await response.json();

    // Si backend devuelve arreglo directo: [...]
    if (Array.isArray(data)) return data;

    // Si backend devuelve objeto con habits: { habits: [...] }
    if (Array.isArray(data.habits)) return data.habits;

    return [];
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
      });
  },
});

export default habitsSlice.reducer;