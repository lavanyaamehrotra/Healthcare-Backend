const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { Patient } = require('../models');
const { authenticate } = require('../middleware/auth');

// Create patient
router.post('/', authenticate, [
  body('name').notEmpty(),
  body('age').isInt({ min: 1, max: 120 }),
  body('gender').isIn(['M','F','O'])
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const patient = await Patient.create({
      name: req.body.name,
      age: req.body.age,
      gender: req.body.gender,
      address: req.body.address || null,
      createdById: req.user.id
    });
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// List patients (owned by user)
router.get('/', authenticate, async (req, res) => {
  try {
    const patients = await Patient.findAll({ where: { createdById: req.user.id }, order: [['createdAt','DESC']] });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Get patient
router.get('/:id', authenticate, async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient || patient.createdById !== req.user.id) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Update
router.put('/:id', authenticate, [
  body('name').optional().notEmpty(),
  body('age').optional().isInt({ min: 1, max: 120 }),
  body('gender').optional().isIn(['M','F','O'])
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient || patient.createdById !== req.user.id) return res.status(404).json({ message: 'Patient not found' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Delete
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id);
    if (!patient || patient.createdById !== req.user.id) return res.status(404).json({ message: 'Patient not found' });
    await patient.destroy();
    res.json({ message: 'Patient deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

module.exports = router;
