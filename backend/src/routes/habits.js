const express = require("express");
const Habit = require("../models/Habit");

const router = express.Router();

// ✅ ALTA: crear hábito
router.post("/", async (req, res) => {
  try {
    const habit = await Habit.create(req.body);
    res.status(201).json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ CAMBIO: actualizar hábito por id
router.put("/:id", async (req, res) => {
  try {
    const updated = await Habit.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Habit not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ BAJA: eliminar hábito por id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Habit.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Habit not found" });
    res.json({ ok: true, deletedId: deleted._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// (extra útil) listar hábitos
router.get("/", async (req, res) => {
  const habits = await Habit.find().sort({ createdAt: -1 });
  res.json(habits);
});

module.exports = router;