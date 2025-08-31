const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { Doctor } = require('../models');
const { authenticate } = require('../middleware/auth');

// Create doctor (auth required)
router.post('/', authenticate, [
  body('name').notEmpty(),
  body('specialization').notEmpty(),
  body('yearsOfExperience').isInt({ min: 0, max: 80 }),
  body('email').isEmail()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const existing = await Doctor.findOne({ where: { email: req.body.email } });
    if (existing) return res.status(400).json({ message: 'Doctor with this email exists' });
    const doc = await Doctor.create({
      name: req.body.name,
      specialization: req.body.specialization,
      yearsOfExperience: req.body.yearsOfExperience,
      email: req.body.email,
      phone: req.body.phone || null,
      createdById: req.user.id
    });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// List doctors (public)
router.get('/', async (req, res) => {
  try {
    const docs = await Doctor.findAll({ order: [['name','ASC']] });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Get doctor
router.get('/:id', async (req, res) => {
  try {
    const doc = await Doctor.findByPk(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Update doctor (auth)
router.put('/:id', authenticate, [
  body('name').optional().notEmpty(),
  body('specialization').optional().notEmpty(),
  body('yearsOfExperience').optional().isInt({ min: 0, max: 80 }),
  body('email').optional().isEmail()
], async (req, res) => {
  try {
    const doc = await Doctor.findByPk(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Doctor not found' });
    await doc.update(req.body);
    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

// Delete doctor (auth)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const doc = await Doctor.findByPk(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Doctor not found' });
    await doc.destroy();
    res.json({ message: 'Doctor deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
});

module.exports = router;
