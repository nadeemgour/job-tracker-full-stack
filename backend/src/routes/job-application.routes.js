
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/auth.middleware');
const jobApplicationController = require('../controllers/job-application.controller');

router.post('/', authMiddleware, jobApplicationController.create);
router.get('/', authMiddleware, jobApplicationController.getAll);
router.get('/:id', authMiddleware, jobApplicationController.getById);
router.put('/:id', authMiddleware, jobApplicationController.update);
router.delete('/:id', authMiddleware, jobApplicationController.remove);

module.exports = router;
