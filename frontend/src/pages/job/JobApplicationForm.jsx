import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import jobApplicationService from '../../services/job-application.service';

function JobApplicationForm() {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        companyName: '',
        jobTitle: '',
        jobUrl: '',
        location: '',
        employmentType: '',
        workMode: '',
        salary: '',
        status: '',
        appliedAt: '',
        notes: ''
    })

    const {id} = useParams();
    const isEditMode = Boolean(id);

    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name] : e.target.value,
        })
    }

    const handleSubmit = async(e) =>{
        e.preventDefault()
        try {
            setError('')
            setSuccess('')
            setLoading(true)
            const response = isEditMode ? await jobApplicationService.update(id, formData) : await jobApplicationService.create(formData);
             
            if (response.success === true) {
                setSuccess(response.message);
                setFormData({
                    companyName: '',
                    jobTitle: '',
                    jobUrl: '',
                    location: '',
                    employmentType: '',
                    workMode: '',
                    salary: '',
                    status: '',
                    appliedAt: '',
                    notes: ''
                })

                navigate('/job-applications')
            }
        } catch (error) {
            setError(
                error.response?.data?.message || "Job Add is Failed"
            );
        }finally{
            setLoading(false)
        }
    }

    useEffect(() =>{
        if(!isEditMode) return;
        const fetchJob = async () =>{
            try {
                setLoading(true);
                const response = await jobApplicationService.getById(id);
                setFormData(response.data);
            } catch (error) {
                setError(
                    error?.response?.data?.message || "Unable to fetch job details"
                );
            }finally{
                setLoading(false);
            }
        }
        fetchJob();
    }, [id, isEditMode])

    return (
        <div className="card shadow-sm">
            <div className="card-body p-4">
                <div className='d-flex justify-content-between'>
                    <h4 className="mb-4">
                        {isEditMode ? 'Edit Job Application' : 'Add Job Application'}
                    </h4>
                    <div className="mb-3">
                        <Link to="/job-applications" className="bg-body-secondary btn btn-sm">
                            Back to Applications
                        </Link>
                    </div>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {success && (
                    <div className='alert alert-success'>
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Company Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter company name"
                                name='companyName'
                                value={formData.companyName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Job Title</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter job title"
                                name='jobTitle'
                                value={formData.jobTitle}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Job URL</label>
                            <input
                                type="url"
                                className="form-control"
                                placeholder="Enter job URL"
                                name='jobUrl'
                                value={formData.jobUrl}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Location</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter location"
                                name='location'
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Employment Type</label>
                            <select className="form-select" name='employmentType'
                             value={formData.employmentType}
                             onChange={handleChange}
                             required
                            >
                                <option value="">Select type</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Work Mode</label>
                            <select className="form-select" name='workMode'
                             value={formData.workMode}
                             onChange={handleChange}
                             required
                            >
                                <option value="">Select mode</option>
                                <option value="Remote">Remote</option>
                                <option value="On-site">On-site</option>
                                <option value="Hybrid">Hybrid</option>
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Salary</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter salary"
                                name='salary'
                                value={formData.salary}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Status</label>
                            <select className="form-select" 
                            name='status'
                            value={formData.status}
                            onChange={handleChange}
                            
                            >
                                <option value="saved">Saved</option>
                                <option value="applied">Applied</option>
                                <option value="interview">Interview</option>
                                <option value="offer">Offer</option>
                                <option value="rejected">Rejected</option>
                                <option value="withdrawn">Withdrawn</option>
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Applied Date</label>
                            <input
                                type="date"
                                className="form-control"
                                name='appliedAt'
                                value={formData.appliedAt}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-12 mb-3">
                            <label className="form-label">Notes</label>
                            <textarea
                                className="form-control"
                                rows="3"
                                placeholder="Enter notes"
                                name='notes'
                                value={formData.notes}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading
                            ? 'Saving...'
                            : isEditMode
                                ? 'Update Application'
                                : 'Save Application'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default JobApplicationForm;