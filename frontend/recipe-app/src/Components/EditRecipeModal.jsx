import React, { useState, useEffect } from 'react';
import './FormComponent.css';
const EditRecipeModal = ({ selectedRecipe, closeModal, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        time: '',
        calories: '',
        ingredients: [],
        steps: [],
        diet: '',
        course: '',
        prep_time: '',
        cook_time: '',
        image: ''
    });

    useEffect(() => {
        if (selectedRecipe) {
            setFormData({
                name: selectedRecipe.name,
                time: selectedRecipe.time.toString(),
                calories: selectedRecipe.calories.toString(),
                ingredients: selectedRecipe.ingredients.join(', '),
                steps: selectedRecipe.steps.join(', '),
                diet: selectedRecipe.diet,
                course: selectedRecipe.course,
                prep_time: selectedRecipe.prep_time.toString(),
                cook_time: selectedRecipe.cook_time.toString(),
                image: selectedRecipe.image
            });
        }
    }, [selectedRecipe]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Convert ingredients and steps back to arrays
        const updatedRecipe = {
            ...formData,
            ingredients: formData.ingredients.split(',').map(item => item.trim()),
            steps: formData.steps.split(',').map(item => item.trim())
        };
        onSave(updatedRecipe);
    };

    return (
        <div className="modal-content">
            <h2>Edit Recipe</h2>
            <form onSubmit={handleSubmit} className='form-container'>
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                <label htmlFor="time">Time (mins):</label>
                <input type="number" id="time" name="time" value={formData.time} onChange={handleChange} required />
                <label htmlFor="calories">Calories:</label>
                <input type="number" id="calories" name="calories" value={formData.calories} onChange={handleChange} required />
                <label htmlFor="ingredients">Ingredients:</label>
                <input type="text" id="ingredients" name="ingredients" value={formData.ingredients} onChange={handleChange} required />
                <label htmlFor="steps">Steps:</label>
                <input type="text" id="steps" name="steps" value={formData.steps} onChange={handleChange} required />
                <label htmlFor="diet">Diet:</label>
                <input type="text" id="diet" name="diet" value={formData.diet} onChange={handleChange} required />
                <label htmlFor="course">Course:</label>
                <input type="text" id="course" name="course" value={formData.course} onChange={handleChange} required />
                <label htmlFor="prep_time">Preparation Time (mins):</label>
                <input type="number" id="prep_time" name="prep_time" value={formData.prep_time} onChange={handleChange} required />
                <label htmlFor="cook_time">Cook Time (mins):</label>
                <input type="number" id="cook_time" name="cook_time" value={formData.cook_time} onChange={handleChange} required />
                <label htmlFor="image">Image URL:</label>
                <input type="text" id="image" name="image" value={formData.image} onChange={handleChange} required />
                <div className="modal-buttons" style={{display:'flex',justifyContent:'center',gap:'50px'}}>
                    <button type="submit" className='formsubmit' style={{width:'30%'}}>Save</button>
                    <button type="button" className='formsubmit' style={{width:'30%'}} onClick={closeModal}>Cancel</button>
                </div>
            </form>
        </div>
    );
};

export default EditRecipeModal;
