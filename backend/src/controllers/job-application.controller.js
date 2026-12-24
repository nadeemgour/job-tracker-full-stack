
const jobApplicationService = require('../services/job-application.service');
const sendResponse = require('../utils/response');

const create = async (req, res) => {
    try {
        const application = await jobApplicationService.createJobApplication(req.user.id, req.body);
        return sendResponse(res, 201, true, 'Job application created successfully', application );
    } catch (error) {
        return sendResponse( res, 400, false, error.message);
    }
};

const getAll = async (req, res) => {
    try {
        const result = await jobApplicationService.getAllJobApplications( req.user.id, req.query);
        return sendResponse( res, 200, true, 'Job applications fetched successfully', result );
    } catch (error) {
        return sendResponse( res, 500, false, error.message );
    }
};


const getById = async (req, res) => {
    try {
        const application = await jobApplicationService.getJobApplicationById( req.user.id, req.params.id );

        return sendResponse( res, 200, true, 'Job application fetched successfully', application);
    } catch (error) {
        return sendResponse( res, 404, false, error.message);
    }
};


const update = async (req, res) => {
    try {
        const application = await jobApplicationService.updateJobApplication(req.user.id, req.params.id, req.body);
        return sendResponse(res, 200, true, 'Job application updated successfully', application);
    } catch (error) {
        return sendResponse(res, 404, false, error.message);
    }
};



const remove = async (req, res) => {
    try {
        await jobApplicationService.deleteJobApplication(req.user.id, req.params.id);

        return sendResponse(res, 200, true, 'Job application deleted successfully');
    } catch (error) {
        return sendResponse(res, 404, false, error.message );
    }
};



module.exports = { create, getAll, getById, update, remove };
