const mongoose = require('mongoose');

const sermonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  preacher: {
    type: String,
    required: true
  },
  videoUrl: {
    type: String,
    required: true
  },
  topic: {
    type: String,
    enum: ['Faith', 'Prayer', 'Love', 'Grace', 'Service', 'Holy Spirit', 'Other'],
    default: 'Other'
  },
  description: {
    type: String
  }
});

// Pre-save hook to transform Google Drive links
sermonSchema.pre('save', function(next) {
  if (this.videoUrl && this.videoUrl.includes('drive.google.com')) {
    // Replace /view with /preview
    this.videoUrl = this.videoUrl.replace(/\/view.*/, '/preview');
  }
  next();
});

module.exports = mongoose.model('Sermon', sermonSchema);
