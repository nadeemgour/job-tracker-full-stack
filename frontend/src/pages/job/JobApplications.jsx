import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { Link } from 'react-router-dom';
import jobApplicationService from '../../services/job-application.service'

function JobApplications() {
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false)
    const [jobApplications, setJobApplications] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 10,
        totalPages: 1
    });

    useEffect(() =>{
        const fetchAllJobApplications = async () =>{
            try {
                setLoading(true);
                const response = await jobApplicationService.getAll({
                    page:currentPage,
                    limit:10
                });
                setJobApplications(response.data.applications);
                setPagination(response.data.pagination);
            } catch (error) {
                setError(
                    error?.response?.data?.message || "Something went wrong!"
                )
            }finally{
                setLoading(false)
            }
        }
        fetchAllJobApplications();
    }, [currentPage])

    const handleDelete = async(id) =>{
        try {
            setLoading(true)
            const response = await jobApplicationService.remove(id)
            if (response.success === true) {
                setSuccess(response.message)

                // Update the UI
                setJobApplications((prevJobs) =>
                    prevJobs.filter((job) => job.id !== id)
                );

            }
        } catch (error) {
            setError(
                error?.response?.data?.message || "Something went wrong!"
            )
        }finally{
            setLoading(false);
        }
    }
    
    return (
        <>
            <PageHeader
                title="Job Applications"
                description="Manage all your job applications.">
                <Link to="/job-applications/create" className="btn btn-primary">
                    Add Application
                </Link>
            </PageHeader>

            <div>
                {loading && 
                   <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                }

                
                {success && <div className='alert alert-success'>{success}</div>}

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}
            </div>

            <div className="card shadow-sm">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Company</th>
                                    <th>Job Title</th>
                                    <th>Location</th>
                                    <th>Status</th>
                                    <th>Applied Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {jobApplications.map((job) => (
                                    <tr key={job.id}>
                                        <th>{job.id}</th>
                                        <td>{job.companyName}</td>
                                        <td>{job.jobTitle}</td>
                                        <td>{job.location}</td>
                                        <td>{job.status}</td>
                                        <td>{job.appliedAt}</td>
                                        <td>
                                            <Link className="btn btn-sm btn-warning me-2"
                                              to={`/job-applications/${job.id}/edit`}>
                                                Edit
                                            </Link>

                                            <button className="btn btn-sm btn-danger"
                                                onClick={() => handleDelete(job.id)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
 
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {pagination.totalPages > 0 && (
                <div className="d-flex justify-content-between align-items-center mt-3">

                    <p className="mb-0">
                        Showing page {pagination.page} of {pagination.totalPages}
                        ({pagination.total} total applications)
                    </p>

                    <div>
                        <button
                            className="btn btn-outline-primary me-2"
                            disabled={currentPage === 1 || loading}
                            onClick={() => setCurrentPage(prev => prev - 1)}
                        >
                            Previous
                        </button>

                        <button
                            className="btn btn-outline-primary"
                            disabled={currentPage >= pagination.totalPages || loading}
                            onClick={() => setCurrentPage(prev => prev + 1)}
                        >
                            Next
                        </button>
                    </div>

                </div>
            )}
        </>
    );
}

export default JobApplications;