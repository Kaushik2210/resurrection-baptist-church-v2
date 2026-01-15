const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const auth = require('../middleware/auth');

// @route   POST api/enquiries
// @desc    Submit an enquiry
// @access  Public
router.post('/', async (req, res) => {
  const { name, email, whatsapp, message } = req.body;

  try {
    const newEnquiry = new Enquiry({
      name,
      email,
      whatsapp,
      message
    });

    await newEnquiry.save();

    // Simulated Workflow
    console.log(`[SIMULATION] Sending WhatsApp notification to ${whatsapp}...`);
    console.log(`[SIMULATION] Sending Email to ${email}...`);
    console.log(`[SIMULATION] Notification Sent!`);

    res.json(newEnquiry);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/enquiries
// @desc    Get all enquiries
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ date: -1 });
    res.json(enquiries);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
