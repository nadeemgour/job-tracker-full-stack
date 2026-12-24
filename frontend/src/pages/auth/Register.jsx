import { useState } from "react";
import { Link } from "react-router-dom";
import './Auth.css';
import authService from "../../services/auth.service";

function Register() {
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name:'',
        email:'',
        password:''
    })
    
    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
            setLoading(true);
            setError('')
            setSuccess('')
            const response = await authService.register(formData)
            
            if(response.success === true){
                setFormData({
                    name: '',
                    email: '',
                    password: ''
                });
                setSuccess(response.message);
            }
        } catch (error) {
            setError(
                error.response?.data?.message || "Registration Failed"
            );
        }finally{
            setLoading(false);
        }
    }
    
    return (
        <div className="auth-page d-flex align-items-center justify-content-center py-5 px-3">
            <div className="auth-card shadow-lg">

                <div className="text-center mb-4">
                    <h2 className="auth-title">Create Account</h2>
                    <p className="auth-subtitle">
                        Start organizing your job search today.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="alert alert-success">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-4">
                        <label className="form-label auth-label">
                            Full Name
                        </label>

                        <input
                            type="text"
                            className="form-control auth-input"
                            placeholder="Enter your name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label auth-label">
                            Email Address
                        </label>

                        <input
                            type="email"
                            className="form-control auth-input"
                            placeholder="Enter your email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label auth-label">
                            Password
                        </label>

                        <input
                            type="password"
                            className="form-control auth-input"
                            placeholder="Create a password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-lg btn-outline-light pb-1 pt-1 w-100"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <div className="text-center mt-4">
                    <p className="auth-subtitle mb-0">
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">
                            Login
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    );

}

export default Register;