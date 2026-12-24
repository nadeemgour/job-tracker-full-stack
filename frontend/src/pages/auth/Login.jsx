import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";
import './Auth.css';

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email:'',
        password:''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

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
            setError('');

            const response = await authService.login(formData);
            const {token, user } = response.data;

            // Update authentication state
            login(token, user);
            
            // Redirect to dashboard
            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed"
            );
        }finally{
            setLoading(false);
        }
    }

    
    return (
        <div className="auth-page d-flex align-items-center justify-content-center py-5 px-3">
            <div className="auth-card shadow-lg">

                <div className="text-center mb-4">
                    <h2 className="auth-title">Welcome Back</h2>
                    <p className="auth-subtitle">
                        Login to manage your job applications.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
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
                            name="password"
                            className="form-control auth-input"
                            placeholder="Enter your password"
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
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <div className="text-center mt-4">
                    <p className="auth-subtitle mb-0">
                        Don't have an account?
                        {' '}
                        <Link to="/register" className="auth-link">
                            Create account
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    );

}

export default Login;