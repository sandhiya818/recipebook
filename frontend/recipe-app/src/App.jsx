import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Recipes from './Components/Recipes';
import MyRecipes from './Components/UrRecipes';
import Wishlist from './Components/Wishlist';
import About from './Components/About';
import Contact from './Components/Contact';
import SignUp from './Components/SignUp';
import Nav from './Components/Nav';
import { UserProvider } from './UserContext';
import './App.css';
import Footer from './Components/Footer';
function App() {
    return (
        <UserProvider>
            
            <Router>
            <Nav/>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/recipe" element={<Recipes />} />
                    <Route path="/urrecipe" element={<MyRecipes />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/signup" element={<SignUp />} />
                </Routes>
                <Footer/>
            </Router>
        </UserProvider>
    );
}

export default App;
