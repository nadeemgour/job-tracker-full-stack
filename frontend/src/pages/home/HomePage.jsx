
import { Link } from 'react-router-dom';
import './Home.css';
import { useAuth } from '../../context/AuthContext';

function Home() {
    const { isAuthenticated } = useAuth();
    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="hero-section container">
                <div className="row align-items-center min-vh-100 py-5">

                    <div className="col-lg-6">
                        <span className="hero-badge">
                            Your Career Journey Starts Here
                        </span>

                        <h1 className="hero-title mt-4">
                            Take Control of Your
                            <span> Job Search.</span>
                        </h1>

                        <p className="hero-description mt-4">
                            Manage your job applications, track interviews,
                            and organize your entire job search in one place.
                        </p>

                        {!isAuthenticated ?(
                            <>
                            <div className="d-flex gap-3 mt-4 flex-wrap">
                                <Link
                                    to="/register"
                                    className="btn btn-primary btn-lg"
                                >
                                    Get Started
                                </Link>

                                <Link
                                    to="/login"
                                    className="btn btn-outline-light btn-lg"
                                >
                                    Login
                                </Link>
                            </div>
                            </>
                        ):('')}

                        <p className="hero-note mt-4">
                            Simple. Organized. Built for your career growth.
                        </p>
                    </div>

                    {/* Dashboard Preview */}
                    <div className="col-lg-6 mt-5 mt-lg-0">
                        <div className="preview-card">

                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div>
                                    <h5 className="text-white mb-1">
                                        My Dashboard
                                    </h5>
                                    <small className="text-secondary">
                                        Job application overview
                                    </small>
                                </div>

                                <span className="preview-dot"></span>
                            </div>

                            <div className="row g-3">
                                {[
                                    ['Total Applications', '24'],
                                    ['Interviews', '05'],
                                    ['Offers', '02'],
                                    ['Rejected', '04']
                                ].map(([label, value]) => (
                                    <div className="col-6" key={label}>
                                        <div className="stat-preview">
                                            <p>{label}</p>
                                            <h3>{value}</h3>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4">
                                <h6 className="text-white mb-3">
                                    Recent Applications
                                </h6>

                                <div className="application-preview">
                                    <div>
                                        <strong>Google</strong>
                                        <small>Backend Developer</small>
                                    </div>
                                    <span className="status-applied">
                                        Applied
                                    </span>
                                </div>

                                <div className="application-preview">
                                    <div>
                                        <strong>Amazon</strong>
                                        <small>Software Engineer</small>
                                    </div>
                                    <span className="status-interview">
                                        Interview
                                    </span>
                                </div>

                                <div className="application-preview">
                                    <div>
                                        <strong>Microsoft</strong>
                                        <small>PHP Developer</small>
                                    </div>
                                    <span className="status-offer">
                                        Offer
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default Home;
