import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import dashboardService from '../../services/dashboard.service';

function Dashboard() {
    const [stats, setStats] = useState({
        total: 0,
        saved: 0,
        applied: 0,
        interview: 0,
        offer: 0,
        rejected: 0,
        withdrawn: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStates = async () => {
            try {
                setLoading(true);
                setError('');
                const response = await dashboardService.getStats();
                setStats(response.data)
            } catch (error) {
                setError(
                    error.response?.data?.message || "Failed to fetch dashboard statistics"
                );
            } finally {
                setLoading(false);
            }
        }
        fetchStates();
    }, [])

    return (
        <>
            <PageHeader
                title="Dashboard"
                description="Track and manage your job applications."
            />
            {loading && <p>Dashboard...</p>}
            {error && (
                <div className='alert alert-danger'>
                    {error}
                </div>
            )}
            {!loading && !error && (
                <div className="row">
                    <StatCard title="Total Applications" count={stats.total} color="primary" />
                    <StatCard title="Saved" count={stats.saved} color="secondary" />
                    <StatCard title="Applied" count={stats.applied} color="info" />
                    <StatCard title="Interviews" count={stats.interview} color="warning" />
                    <StatCard title="Offers" count={stats.offer} color="success" />
                    <StatCard title="Rejected" count={stats.rejected} color="danger" />
                    <StatCard title="Withdrawn" count={stats.withdrawn} color="dark" />
                </div>
            )}
        </>
    );
}

export default Dashboard;