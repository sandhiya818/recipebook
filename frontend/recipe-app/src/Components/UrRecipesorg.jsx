import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { UserContext } from '../UserContext';
import Modal from 'react-modal';
import FormComponent from './FormComponent'; // Import the form component
Modal.setAppElement('#root'); // Bind modal to your app
function UrRecipes() {
    const { user } = useContext(UserContext);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false); // 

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
            console.log("Fetched recipes:", res.data); // Log fetched data
            setRecipes(res.data);
        } catch (err) {
            console.error("Error fetching recipes:", err);
        } finally {
            setLoading(false);
        }
    };
    

    if (loading) {
        return <div>Login/Add recipes </div>;
    }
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

    
    return (
        <>
          <div className="container">
            <div className="recipecontainer">
              <div className='black'><h1>YOUR RECIPES</h1></div>
            </div>
            <div className="recipes-grid">
            <div style={{border:'3px solid brown'}} className="recipe-card">
          <button className='add-button' onClick={openFormModal}>+</button>
          </div>
              {recipes.length > 0 ? (
                recipes.map((recipe) => (
                  <div key={recipe._id} className="recipe-card" onClick={() => openRecipeModal(recipe)}>
                    <img src={recipe.image} alt={recipe.name} className="recipe-image" />
                    <h2 className="recipe-title">{recipe.name}</h2>
                    <p className="recipe-title2"><span><i class='bx bxs-time' ></i>{recipe.time} mins</span> <span>{recipe.calories} Cals</span></p>
                  </div>
                ))
              ) : (
                <p></p>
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

export default UrRecipes;
