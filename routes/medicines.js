const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const MedicineSchema = new mongoose.Schema({
  uid: String,
  name: String,
  type: String,
  dosage: String,
  duration: String,
  dosesPerDay: Number,
  whenToTake: String,
  times: [String],
  days: [String],
  notes: String,
  quantity: Number,
  refillAlert: Boolean,
  status: { type: String, default: "upcoming" }
}, { timestamps: true });

const Medicine = mongoose.model("Medicine", MedicineSchema);

// Add medicine
router.post("/add", async (req, res) => {
  try {
    const medicine = new Medicine(req.body);
    await medicine.save();
    res.json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get medicines by uid
router.get("/:uid", async (req, res) => {
  try {
    const medicines = await Medicine.find({ uid: req.params.uid });
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark as taken
router.put("/taken/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      { status: "taken" },
      { new: true }
    );
    res.json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Delete medicine
router.delete("/delete/:id", async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: "Medicine deleted!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;