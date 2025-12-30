import React, { useState } from 'react';
import './Register.css';

function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    const validateForm = (e) => {
        e.preventDefault();
        let nameError = "";
        let emailError = "";
        let passwordError = "";
        let isValid = true;

        if (formData.name === "") {
            nameError = "Name is required";
            isValid = false;
        }

        if (formData.email === "") {
            emailError = "Email is required";
            isValid = false;
        }

        if (formData.password.length < 6) {
            passwordError = "Password must be at least 6 characters";
            isValid = false;
        }

        setErrors({
            name: nameError,
            email: emailError,
            password: passwordError
        });

        if (isValid) {
            alert("Form submitted successfully!");
            return true;
        }
        return false;
    };

    return (
        <div className="form-container">
            <h2>Register</h2>
            <form onSubmit={validateForm}>
                <label>Name</label>
                <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <div className="error">{errors.name}</div>

                <label>Email</label>
                <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <div className="error">{errors.email}</div>

                <label>Password</label>
                <input
                    type="password"
                    id="password"
                    value={formData.password}
                    onChange={handleChange}
                />
                <div className="error">{errors.password}</div>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Register;
