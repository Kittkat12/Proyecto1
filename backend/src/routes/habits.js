const express = require("express");
const Habit = require("../models/Habit");
const authMiddleware = require("../../middleware/authMiddleware");
const router = express.Router();

// Crear habitos aqui-------------------------
router.post("/", authMiddleware, async (req, res) => {
  try {
    const habit = await Habit.create({
      ...req.body,
      user: req.user.userId,
    });

    res.status(201).json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Actualizar habito aqui---------------------------
router.put("/:id", authMiddleware, async (req, res) => {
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

// Eliminar habito*--------------------------------------
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deleted = await Habit.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Habit not found" });
    res.json({ ok: true, deletedId: deleted._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// AQUI HAY QUE LISTAR HABITOS ----------AQUI ACTUALIZACION EL AUTHMIDDLEWARE----------------------------------------------------------------
router.get("/", authMiddleware, async (req, res) => {
  const habits = await Habit.find({ user: req.user.userId }).sort({ createdAt: -1 });
  res.json(habits);
});
//HABITO RELIZADO, BOTON DONE-------------------------------------------------------------------------------
router.patch("/:id/done", authMiddleware, async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);

    if (!habit) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const todayDate = new Date();
    const today = todayDate.toISOString().split("T")[0];

    if (habit.completedDates.includes(today)) {
      return res.status(400).json({ error: "Habit already completed today" });
    }

    let newStreak = 1;

    if (habit.lastCompletedAt) {
      const lastDate = new Date(habit.lastCompletedAt);

      const todayOnly = new Date(todayDate);
      todayOnly.setHours(0, 0, 0, 0);

      const lastOnly = new Date(lastDate);
      lastOnly.setHours(0, 0, 0, 0);

      const diffMs = todayOnly - lastOnly;
      const diffDays = diffMs / (1000 * 60 * 60 * 24);

      if (diffDays === 1) {
        newStreak = habit.streak + 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      } else {
        newStreak = habit.streak;
      }
    }

    habit.completedDates.push(today);
    habit.lastCompletedAt = todayDate;
    habit.streak = newStreak;

    await habit.save();

    res.json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
module.exports = router;