const express = require('express');
const router = express.Router();
const Recipe = require('../models/recipes');

// Route to get all recipes
router.get('/', async (req, res) => {
  try {
    let recipes;
    if (req.query.user) {
      recipes = await Recipe.find({ user: req.query.user }).sort({ createdAt: -1 });
    } else {
      recipes = await Recipe.find().sort({ createdAt: -1 });
    }
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Route to add a new recipe
router.post('/', async (req, res) => {
  const recipe = new Recipe({
    name: req.body.name,
    ingredients: req.body.ingredients,
    steps: req.body.steps,
    diet: req.body.diet,
    course: req.body.course,
    calories: req.body.calories,
    time: req.body.time,
    prep_time: req.body.prep_time,
    cook_time: req.body.cook_time,
    image: req.body.image,
    user: req.body.user,
  });

  try {
    const newRecipe = await recipe.save();
    res.status(201).json(newRecipe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Delete recipe endpoint
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(id);

    if (!deletedRecipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    res.status(200).json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update recipe endpoint
router.put('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedRecipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    res.status(200).json(updatedRecipe);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});
module.exports = router;
