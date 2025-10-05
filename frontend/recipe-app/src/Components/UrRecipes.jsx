import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { UserContext } from '../UserContext';
import Modal from 'react-modal';
import FormComponent from './FormComponent'; // Import the form component
import EditRecipeModal from './EditRecipeModal'; // Import the edit modal component

Modal.setAppElement('#root'); // Bind modal to your app

function UrRecipes() {
    const { user } = useContext(UserContext);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        if (user) {
            fetchRecipes();
        } else {
            setLoading(false);
        }
    }, [user]);

    const fetchRecipes = async () => {
        try {
            const res = await axios.get('http://localhost:5000/recipes', {
                params: { user: user.firstName }
            });
            setRecipes(res.data);
        } catch (err) {
            console.error("Error fetching recipes:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
      const confirmDelete = window.confirm("Are you sure you want to delete this recipe?");
      if (confirmDelete) {
          try {
              await axios.delete(`http://localhost:5000/recipes/${id}`);
              fetchRecipes(); // Refresh recipes after deletion
          } catch (err) {
              console.error("Error deleting recipe:", err);
          }
      }
  };

    const handleEditSave = async (updatedRecipe) => {
        try {
            await axios.put(`http://localhost:5000/recipes/${selectedRecipe._id}`, updatedRecipe);
            fetchRecipes(); // Refresh recipes after update
            closeEditModal(); // Close the edit modal
        } catch (err) {
            console.error("Error updating recipe:", err);
        }
    };

    const openRecipeModal = (recipe) => {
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

    const openEditModal = (recipe) => {
        setSelectedRecipe(recipe);
        setIsEditModalOpen(true);
    };

    const closeEditModal = () => {
        setIsEditModalOpen(false);
        setSelectedRecipe(null);
    };

    if (loading) {
        return <div>Login/Add recipes</div>;
    }

    return (
        <>
            <div className="container">
                <div className="recipecontainer">
                    <div className='black'><h1>YOUR RECIPES</h1></div>
                </div>
                <div className="recipes-grid">
                    <div style={{ border: '3px solid brown' }} className="recipe-card">
                        <button className='add-button' onClick={openFormModal}>+</button>
                    </div>
                    {recipes.length > 0 ? (
                        recipes.map((recipe) => (
                          <div key={recipe._id} className="recipe-card">
                          <div className="image-contain">
                              <img src={recipe.image} alt={recipe.name} className="recipe-image" onClick={() => openRecipeModal(recipe)} />
                              <div className="buttons-container">
                                  <button className='icons' onClick={() => openEditModal(recipe)}><i className='bx bxs-edit'></i></button>
                                  <button className='icons' onClick={() => handleDelete(recipe._id)}><i className='bx bx-trash-alt'></i></button>
                              </div>
                          </div>
                          <h2 className="recipe-title">{recipe.name}</h2>
                          <p className="recipe-title2">
                              <span><i className='bx bxs-time'></i>{recipe.time} mins</span> <span>{recipe.calories} Cals</span>
                          </p>
                      </div>
                      
                        ))
                    ) : (
                        <p>No recipes found</p>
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
                                <img src={selectedRecipe.image} alt={selectedRecipe.name} />
                            </div>
                            <div className="title">
                                <h1>{selectedRecipe.name}</h1>
                                
                            </div>
                        </div>
                        <div className="content">
                            <div className="column">
                                <div className="ingredients">
                                    <h2 style={{ marginBottom: '10px' }}>Ingredients:</h2>
                                    <ul>
                                        {selectedRecipe.ingredients.map((ingredient, index) => (
                                            <li key={index}>{ingredient}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="column">
                                <div className="directions">
                                    <h2 style={{ marginBottom: '10px' }}>Steps:</h2>
                                    <ul>
                                        {selectedRecipe.steps.map((step, index) => (
                                            <li key={index}>{step}</li>
                                        ))}
                                    </ul>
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

                {isFormOpen && (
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
                )}

                {isEditModalOpen && (
                    <Modal
                        isOpen={isEditModalOpen}
                        onRequestClose={closeEditModal}
                        contentLabel="Edit Recipe"
                        className="modal"
                        overlayClassName="modal-overlay"
                    >
                        <button className="close-button" onClick={closeEditModal}>×</button>
                        <EditRecipeModal selectedRecipe={selectedRecipe} closeModal={closeEditModal} onSave={handleEditSave} />
                    </Modal>
                )}
            </div>
        </>
    );
}

export default UrRecipes;
