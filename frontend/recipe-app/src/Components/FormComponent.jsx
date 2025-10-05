import React, { useState, useContext } from 'react';
import './FormComponent.css';
import { UserContext } from '../UserContext';

function FormComponent({ closeModal }) {
  const { user } = useContext(UserContext); // Access user from context
  const [formData, setFormData] = useState({
    name: '',
    ingredients: '',
    steps: '',
    diet: '',
    course: '',
    calories: '',
    time: '',
    prep_time: '',
    cook_time: '',
    image: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login before adding a recipe.');
      return;
    }
    // Transform ingredients and steps into arrays
    const formattedData = {
      ...formData,
      ingredients: formData.ingredients.split(',').map(item => item.trim()),
      steps: formData.steps.split(',').map(step => step.trim()),
      user: user.firstName, // Add user's first name to the recipe data
    };

    fetch('http://localhost:5000/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formattedData)
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Recipe added:', data);
        closeModal();
      })
      .catch((error) => console.error('Error adding recipe:', error));
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Add Recipe</h2>

      <label htmlFor="name">Recipe Name:</label>
      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />

      <label htmlFor="ingredients">Ingredients (separated by commas):</label>
      <textarea id="ingredients" name="ingredients" value={formData.ingredients} onChange={handleChange} required></textarea>

      <label htmlFor="steps">Steps (separated by commas):</label>
      <textarea id="steps" name="steps" value={formData.steps} onChange={handleChange} required></textarea>

      <label htmlFor="diet">Diet:</label>
      <input type="text" id="diet" name="diet" value={formData.diet} onChange={handleChange} required />

      <label htmlFor="course">Course:</label>
      <input type="text" id="course" name="course" value={formData.course} onChange={handleChange} required />

      <label htmlFor="calories">Calories:</label>
      <input type="number" id="calories" name="calories" value={formData.calories} onChange={handleChange} required />
      <label htmlFor="prep_time">Preparation Time (in mins):</label>
      <input type="number" id="prep_time" name="prep_time" value={formData.prep_time} onChange={handleChange} required />
      <label htmlFor="cook_time">Cook Time (in mins):</label>
      <input type="number" id="cook_time" name="cook_time" value={formData.cook_time} onChange={handleChange} required />
      <label htmlFor="time">Total Time (in mins):</label>
      <input type="number" id="time" name="time" value={formData.time} onChange={handleChange} required />
      <label htmlFor="image">Image URL:</label>
      <input type="text" id="image" name="image" value={formData.image} onChange={handleChange} required />

      <button type="submit" className='formsubmit'>Submit Recipe</button>
    </form>
  );
}

export default FormComponent;
