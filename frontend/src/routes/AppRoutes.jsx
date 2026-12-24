
import { Routes, Route } from 'react-router-dom';

import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Dashboard from '../pages/dashboard/Dashboard';
import JobApplications from '../pages/job/JobApplications';
import JobApplicationForm from '../pages/job/JobApplicationForm';
import Home from '../pages/home/HomePage';

import Layout from '../layouts/Layout';

import ProtectedRoute from './ProtectedRoute';
import GuestRoute from './GuestRoute';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout><Home/></Layout>} />

            {/* Guest Routes */}
            <Route element={<GuestRoute />}>
                <Route
                    path="/login"
                    element={
                        <Layout>
                            <Login />
                        </Layout>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <Layout>
                            <Register />
                        </Layout>
                    }
                />
            </Route>

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
                <Route
                    path="/dashboard"
                    element={
                        <Layout className='container mt-4'>
                            <Dashboard />
                        </Layout>
                    }
                />

                <Route
                    path="/job-applications"
                    element={
                        <Layout className = 'container mt-4'>
                            <JobApplications />
                        </Layout>
                    }
                />

                <Route
                    path="/job-applications/create"
                    element={
                        <Layout className = 'container mt-4'>
                            <JobApplicationForm />
                        </Layout>
                    }
                />
                <Route
                    path="/job-applications/:id/edit"
                    element={
                        <Layout className = 'container mt-4'>
                            <JobApplicationForm />
                        </Layout>
                    }
                />
            </Route>
        </Routes>
    );
}

export default AppRoutes;
