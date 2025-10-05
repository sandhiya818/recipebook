import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import FormComponent from './FormComponent'; // Import the form component

Modal.setAppElement('#root'); // Bind modal to your app

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false); // State to manage form modal
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState(''); // State for sorting
  const [searchBy, setSearchBy] = useState('name'); 
  useEffect(() => {
    // Fetch recipes from the backend API when the component mounts
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await fetch('http://localhost:5000/recipes');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        console.log('Fetched recipes:', data); // Log the fetched recipes
        setRecipes(data);
      } else {
        throw new Error('Response is not JSON');
      }
    } catch (error) {
      console.error('Error fetching recipes:', error);
      // Optionally show user-friendly message on the UI
    }
  };

  const openRecipeModal = (recipe) => {
    console.log('Opening modal for recipe:', recipe);
    setSelectedRecipe(recipe);
    setModalIsOpen(true);
  };

  const closeRecipeModal = () => {
    setModalIsOpen(false);
    setSelectedRecipe(null);
  };

  const openFormModal = () => {
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    setIsFormOpen(false);
    fetchRecipes(); // Fetch updated recipes after closing the form
  };

  const likeRecipe = () => {
    console.log('Like recipe:', selectedRecipe);
    // Implement the like functionality
  };

  const addToCart = () => {
    console.log('Add to cart:', selectedRecipe);
    // Implement the add to cart functionality
  };

  const shareRecipe = () => {
    console.log('Share recipe:', selectedRecipe);
    // Implement the share functionality
  };

  // Filtered and sorted recipes based on search term and sort criteria
  const filteredRecipes = recipes.filter((recipe) =>
    searchBy === 'name'
      ? recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
      : recipe.ingredients.some((ingredient) =>
          ingredient.toLowerCase().includes(searchTerm.toLowerCase())
        )
  );

  const sortedRecipes = sortBy === 'name' ? filteredRecipes.sort((a, b) => a.name.localeCompare(b.name)) :
    sortBy === 'time' ? filteredRecipes.sort((a, b) => a.time - b.time) :
    sortBy === 'calories' ? filteredRecipes.sort((a, b) => a.calories - b.calories) :
    filteredRecipes;

  return (
    <>
      <div className="container">
        <div className="recipecontainer">
          <div className='black'><h1>RECIPES</h1></div>
        </div>
        <div className="search-sort">
          
          <input
            type="text"
            placeholder={searchBy === 'name' ? 'Search by recipe name' : 'Search by ingredient'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            value={searchBy}
            onChange={(e) => setSearchBy(e.target.value)}
            style={{ marginRight: '10px', padding: '5px' }}
          >
            <option value="name">Recipe Name</option>
            <option value="ingredient">Ingredient</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value="">Sort by</option>
            <option value="name">Name</option>
            <option value="time">Time</option>
            <option value="calories">Calories</option>
          </select>
        </div>
        
        
        <div className="recipes-grid">
          <div style={{border:'3px solid brown'}} className="recipe-card">
          <button className='add-button' onClick={openFormModal}>+</button>
          </div>
          {sortedRecipes.length > 0 ? (
            sortedRecipes.map((recipe) => (
              <div key={recipe._id} className="recipe-card" onClick={() => openRecipeModal(recipe)}>
                <img src={recipe.image} alt={recipe.name} className="recipe-image" />
                <h2 className="recipe-title">{recipe.name}</h2>
                <p className="recipe-title2"><span><i class='bx bxs-time' ></i> {recipe.time} mins</span> <span>{recipe.calories} Cals</span></p>
              </div>
            ))
          ) : (
            <p>No recipes found.</p>
          )}
        </div>
        {selectedRecipe && (
          <Modal
            isOpen={modalIsOpen}
            onRequestClose={closeRecipeModal}
            contentLabel="Recipe Details"
            className="modal"
            overlayClassName="modal-overlay"
          >
            <button className="close-button" onClick={closeRecipeModal}>×</button>
            <div className="image-container">
            <div className="circle">
            <img src={selectedRecipe.image} alt={selectedRecipe.name}/>
            </div>
            <div className="title">
                <h1>{selectedRecipe.name}</h1>
            </div>
            </div>
            <div className="content">
            <div className="column">
            <div className="ingredients">
                    <h2 style={{marginBottom:'10px'}}>Ingredients:</h2>
                    <ul>
                      {selectedRecipe.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                    ))}
                </ul>
              </div>
            
            </div>
            <div class="column">
                <div class="directions">
            <h2 style={{marginBottom:'10px'}}>Steps:</h2>
            <ol className='steps'>
              {selectedRecipe.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
            </div>
            </div>
            </div>
            <div class="notes">
            <h2 style={{border:'none',marginLeft:'10px'}}>DETAILS:</h2>
            <table className="recipe-details-table">
              <tbody>
                <tr>
                  <th><strong>Diet</strong></th>
                  <td>{selectedRecipe.diet}</td>
                  <th><strong>Course</strong></th>
                  <td>{selectedRecipe.course}</td>
                  <th><strong>Calories</strong></th>
                  <td>{selectedRecipe.calories}</td>
                  <th><strong>Preparation Time</strong></th>
                  <td>{selectedRecipe.prep_time} mins</td>
                  <th><strong>Cook Time</strong></th>
                  <td>{selectedRecipe.cook_time} mins</td>
                  <th><strong>Time</strong></th>
                  <td>{selectedRecipe.time} mins</td>
                </tr>
              </tbody>
            </table>
            </div>
          </Modal>
        )}

        <Modal
          isOpen={isFormOpen}
          onRequestClose={closeFormModal}
          contentLabel="Add Recipe"
          className="modal"
          overlayClassName="modal-overlay"
        >
          <button className="close-button" onClick={closeFormModal}>×</button>
          <FormComponent closeModal={closeFormModal} />
        </Modal>
      </div>
    </>
  );
}

export default Recipes;
