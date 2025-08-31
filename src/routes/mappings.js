const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { Mapping, Patient, Doctor } = require('../models');
const { authenticate } = require('../middleware/auth');

// Assign doctor to patient
router.post('/', authenticate, [
  body('patient').isInt(),
  body('doctor').isInt()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { patient: patientId, doctor: doctorId } = req.body;
  try {
    const patient = await Patient.findByPk(patientId);
    if (!patient || patient.createdById !== req.user.id) return res.status(400).json({ message: 'Patient not found or not owned by you' });
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) return res.status(400).json({ message: 'Doctor not found' });
    const [mapping, created] = await Mapping.findOrCreate({
      where: { patientId, doctorId },
      defaults: { addedById: req.user.id }
    });
    if (!created) return res.status(400).json({ message: 'Mapping already exists' });
    res.status(201).json(mapping);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// List mappings (only for current user's patients)
router.get('/', authenticate, async (req, res) => {
  try {
    const mappings = await Mapping.findAll({ order: [['createdAt','DESC']] });
    const filtered = [];
    for (const m of mappings) {
      const patient = await Patient.findByPk(m.patientId);
      if (patient && patient.createdById === req.user.id) filtered.push(m);
    }
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Get doctors for a patient
router.get('/:patientId', authenticate, async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.patientId);
    if (!patient || patient.createdById !== req.user.id) return res.status(404).json({ message: 'Patient not found' });
    const doctors = await patient.getDoctors();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Delete mapping (by id)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const mapping = await Mapping.findByPk(req.params.id);
    if (!mapping) return res.status(404).json({ message: 'Mapping not found' });
    const patient = await Patient.findByPk(mapping.patientId);
    if (!patient || patient.createdById !== req.user.id) return res.status(403).json({ message: 'Not allowed to delete this mapping' });
    await mapping.destroy();
    res.json({ message: 'Mapping removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

module.exports = router;
