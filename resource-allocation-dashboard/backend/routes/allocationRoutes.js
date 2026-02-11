const express = require('express');
const router = express.Router();
const resourceAllocationController = require('../controllers/resourceAllocationController');

// Allocation endpoints
router.get('/dashboard/summary', resourceAllocationController.getDashboardSummary);
router.get('/', resourceAllocationController.getAllocations);
router.post('/', resourceAllocationController.createAllocation);
router.get('/projects/:projectId', resourceAllocationController.getAllocationsByProject);
router.get('/teams/:teamId', resourceAllocationController.getAllocationsByTeam);
router.get('/:id', resourceAllocationController.getAllocation);
router.put('/:id', resourceAllocationController.updateAllocation);
router.delete('/:id', resourceAllocationController.deleteAllocation);

module.exports = router;
