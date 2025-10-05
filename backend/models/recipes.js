const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  ingredients: {
    type: [String],
    required: true,
  },
  steps: {
    type: [String],
    required: true,
  },
  diet: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  calories: {
    type: Number,
    required: true,
  },
  time: {
    type: Number,
    required: true,
  },
  prep_time: {
    type: Number,
    required: true,
  },
  cook_time: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  user:{
    type: String,
    required: true,
  },
  wishlist:{
    type: [String],
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Recipe || mongoose.model('Recipe', RecipeSchema);
