
const JobApplication = require('../models/JobApplication');

const createJobApplication = async (userId, data) => {
    const { companyName, jobTitle, jobUrl, location, employmentType, workMode, salary, status, appliedAt, notes } = data;
    const application = await JobApplication.create({ userId, companyName, jobTitle, jobUrl, location, employmentType, workMode, salary, status, appliedAt, notes });
    return application;
};


const getAllJobApplications = async (userId, query) => {
    const { page = 1, limit = 10, status } = query;
    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.min( Math.max(parseInt(limit, 10) || 10, 1), 100 );

    const offset = (pageNumber - 1) * pageSize;
    const where = { userId };

    if (status) {
        where.status = status;
    }

    const { count, rows } = await JobApplication.findAndCountAll({
        where,
        limit: pageSize,
        offset,
        order: [['createdAt', 'DESC']]
    });

    return {
        applications: rows,
        pagination: {
            total: count,
            page: pageNumber,
            limit: pageSize,
            totalPages: Math.ceil(count / pageSize)
        }
    };
};

const getJobApplicationById = async(userId, applicationId) =>{
    const application = await JobApplication.findOne({
        where: {
            id: applicationId,
            userId
        }
    });

    if (!application) {
        throw new Error('Job application not found');
    }

    return application;
}


const updateJobApplication = async (userId, applicationId, data) => {
    const application = await JobApplication.findOne({
        where: {
            id: applicationId,
            userId
        }
    });

    if (!application) {
        throw new Error('Job application not found');
    }

    const allowedFields = [
        'companyName',
        'jobTitle',
        'jobUrl',
        'location',
        'employmentType',
        'workMode',
        'salary',
        'status',
        'appliedAt',
        'notes'
    ];

    const updateData = {};

    for (const field of allowedFields) {
        if (data[field] !== undefined) {
            updateData[field] = data[field];
        }
    }

    await application.update(updateData);

    return application;
};



const deleteJobApplication = async (userId, applicationId) => {
    const application = await JobApplication.findOne({
        where: {
            id: applicationId,
            userId
        }
    });

    if (!application) {
        throw new Error('Job application not found');
    }

    await application.destroy();

    return true;
};



module.exports = { createJobApplication, getAllJobApplications, getJobApplicationById, updateJobApplication, deleteJobApplication };
