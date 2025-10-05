import React, { useContext } from 'react';
import { UserContext } from '../UserContext';

function Nav() {
    const { user, setUser } = useContext(UserContext);

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <nav className="navbar">
            <h2 style={{ border: 'none' }}>
                {user ? <><i className='bx bxs-user-circle'></i> {user.firstName}</> : 'Food Fiction'}
            </h2>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/recipe">Recipes</a></li>
                <li><a href="/urrecipe">MyRecipes</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
                {user ? (
                    <>
                        <li><a><button onClick={handleLogout} style={{ backgroundColor: '#8b0000', color: 'white'}}><i class='bx bx-log-out-circle' ></i>Logout</button></a></li>
                    </>
                ) : (
                    <li>
                        <a href="/signup" style={{ backgroundColor: '#8b0000', color: 'white' }}>
                            <i className='bx bx-log-in-circle'></i> LogIn
                        </a>
                    </li>
                )}
            </ul>
        </nav>
    );
}

export default Nav;
