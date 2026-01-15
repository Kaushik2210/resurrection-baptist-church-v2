const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Choir Practice', 'Sunday Service', 'Midweek Service', 'Event'],
    default: 'Event'
  },
  description: {
    type: String
  }
});

module.exports = mongoose.model('Event', eventSchema);
