const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String, // Can store HTML or simple text
        required: true
    },
    author: {
        type: String,
        default: 'Admin'
    },
    image: {
        type: String, // URL to image
        default: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800' // Generic fallback
    },
    tags: [String],
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Post', PostSchema);
