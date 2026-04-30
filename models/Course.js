const mongoose = require('mongoose');
const { Schema } = mongoose;

const courseSchema = new Schema({
  title: String,
  description: String,
  instructor: String
});

module.exports = mongoose.model('Course', courseSchema);