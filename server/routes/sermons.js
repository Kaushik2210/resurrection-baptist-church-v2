const express = require('express');
const router = express.Router();
const Sermon = require('../models/Sermon');
const auth = require('../middleware/auth');

// @route   GET api/sermons
// @desc    Get all sermons
// @access  Public
router.get('/', async (req, res) => {
  try {
    const sermons = await Sermon.find().sort({ date: -1 });
    res.json(sermons);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/sermons
// @desc    Add new sermon
// @access  Private
router.post('/', auth, async (req, res) => {
  const { title, preacher, videoUrl, topic, description, date } = req.body;

  try {
    const newSermon = new Sermon({
      title,
      preacher,
      videoUrl,
      topic,
      description,
      date
    });

    const sermon = await newSermon.save();
    res.json(sermon);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
