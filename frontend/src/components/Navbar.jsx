import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/auth.service';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/JobTracker_logo.png';
function Navbar() {
    const navigate = useNavigate();
    const { isAuthenticated, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await authService.logout();
        } catch (error) {
            console.log(error);
        } finally {
            logout();
            navigate('/login');
        }
    };
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <img
                        src={logo}
                        alt="JobTracker"
                        className="navbar-logo"
                    />
                </Link>

                <div className="navbar-nav">
                    {isAuthenticated ? (
                        <>
                            <Link className="nav-link" to="/dashboard">
                                Dashboard
                            </Link>

                            <Link className="nav-link" to="/job-applications">
                                Job Applications
                            </Link>

                            <button onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="nav-link" to="/login">
                                Login
                            </Link>

                            <Link className="nav-link" to="/register">
                                Register
                            </Link>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
}

export default Navbar;