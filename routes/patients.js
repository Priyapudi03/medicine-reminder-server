const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  uid: String,
  firstName: String,
  lastName: String,
  dob: String,
  bloodGroup: String,
  gender: String,
  phone: String,
  email: String,
  address: String,
  allergies: String,
  conditions: String,
  emergencyName: String,
  emergencyRelation: String,
  emergencyPhone: String,
}, { timestamps: true });

const Patient = mongoose.model("Patient", PatientSchema);

// Register patient
router.post("/register", async (req, res) => {
  try {
    const existing = await Patient.findOne({ uid: req.body.uid });
    if (existing) return res.json(existing);
    const patient = new Patient(req.body);
    await patient.save();
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get patient
router.get("/:uid", async (req, res) => {
  try {
    const patient = await Patient.findOne({ uid: req.params.uid });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;