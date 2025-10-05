import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { UserContext } from '../UserContext';
import { useNavigate } from 'react-router-dom';

function SignUp() {
    const { user, setUser } = useContext(UserContext);
    const [isRegistering, setIsRegistering] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    });
    const navigate = useNavigate();
    const { firstName, lastName, email, password } = formData;
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false); 
    useEffect(() => {
        if (user) {
            console.log("User found in context:", user);
            fetchUserData(user._id);
        }
    }, [user]);

    const fetchUserData = async (userId) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/user/${userId}/data`);
            const userData = {
                ...res.data,
            };
            localStorage.setItem('userData', JSON.stringify(userData));
            console.log("User data stored in local storage:", userData);
        } catch (err) {
            console.error("Error fetching user data: ", err);
        }
    };

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            let res;
            if (isRegistering) {
                res = await axios.post('http://localhost:5000/api/auth/register', formData);
                setIsRegistering(false);
            } else {
                res = await axios.post('http://localhost:5000/api/auth/login', formData);
                navigate('/');
            }
            const userData = res.data.user;
            setUser(userData); // Save user data in context
            localStorage.setItem('userData', JSON.stringify(userData)); // Store user data in local storage
            console.log("User data stored in context and local storage:", userData);
            fetchUserData(userData._id); // Fetch additional user data
            setTimeout(() => setSuccessMessage(''), 1000);
        } catch (err) {
            setErrorMessage(err.response?.data?.message || "An error occurred");
            setTimeout(() => setErrorMessage(''), 3000);
        }
    };
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };
    return (
        <>
            {successMessage && <div className="success-popup">{successMessage}</div>}
            <div className="bgs">
                <div className="wrapper">
                    <div className="form-box">
                        {!isRegistering ? (
                            <form className="login-container" id="login" onSubmit={onSubmit}>
                                <div className="top">
                                    <span>Don't have an account? <a href="#" onClick={() => setIsRegistering(true)}>Sign Up</a></span>
                                    <header>Login</header>
                                </div>
                                <div className="input-box">
                                    <input type="text" className="input-field" placeholder="Email" name="email" value={email} onChange={onChange} required />
                                    <i className="bx bx-user"></i>
                                </div>
                                <div className="input-box">
                                <input type={showPassword ? 'text' : 'password'} className="input-field" placeholder="Password" name="password" value={password} onChange={onChange} required />
                                <i className="bx bx-lock-alt"></i>
                                <span className="toggle-password" onClick={togglePasswordVisibility}>
                                        {showPassword ? <i className="bx bx-hide"></i> : <i className="bx bx-show"></i>}
                                    </span>
                                </div>
                                <div className="input-box">
                                    <input type="submit" className="submit" value="Sign In" />
                                </div>
                                <div className="two-col">
                                    <div className="one">
                                        <input type="checkbox" id="login-check" />
                                        <label htmlFor="login-check"> Remember Me</label>
                                    </div>
                                    <div className="two">
                                        <label><a href="#">Forgot password?</a></label>
                                    </div>
                                </div>
                            </form>
                        ) : (
                            <form className="register-container" id="register" style={{ right: isRegistering ? '0px' : '-520px' }} onSubmit={onSubmit}>
                                <div className="top">
                                    <span>Have an account? <a href="#" onClick={() => setIsRegistering(false)}>Login</a></span>
                                    <header>Sign Up</header>
                                </div>
                                <div className="two-names">
                                    <div className="input-box">
                                        <input type="text" className="input-fieldname" placeholder="Firstname" name="firstName" value={firstName} onChange={onChange} required />
                                        <i className="bx bx-user"></i>
                                    </div>
                                    <div className="input-box">
                                        <input type="text" className="input-fieldname" placeholder="Lastname" name="lastName" value={lastName} onChange={onChange} required />
                                        <i className="bx bx-user"></i>
                                    </div>
                                </div>
                                <div className="input-box">
                                    <input type="text" className="input-field" placeholder="Email" name="email" value={email} onChange={onChange} required />
                                    <i className="bx bx-envelope"></i>
                                </div>
                                <div className="input-box">
                                <input type={showPassword ? 'text' : 'password'} className="input-field" placeholder="Password" name="password" value={password} onChange={onChange} required />
                                <i className="bx bx-lock-alt"></i>
                                    <span className="toggle-password" onClick={togglePasswordVisibility}>
                                        {showPassword ? <i className="bx bx-hide"></i> : <i className="bx bx-show"></i>}
                                    </span>
                                </div>
                                <div className="input-box">
                                    <input type="submit" className="submit" value="Register" />
                                </div>
                                <div className="two-col">
                                    <div className="one">
                                        <input type="checkbox" id="register-check" />
                                        <label htmlFor="register-check"> Remember Me</label>
                                    </div>
                                    <div className="two">
                                        <label><a href="#">Terms & conditions</a></label>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default SignUp;
