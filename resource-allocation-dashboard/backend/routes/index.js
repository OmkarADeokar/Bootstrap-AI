const express = require('express');
const router = express.Router();

const allocationRoutes = require('./allocationRoutes');
const projectRoutes = require('./projectRoutes');
const teamRoutes = require('./teamRoutes');
const engineerRoutes = require('./engineerRoutes');
const workCategoryRoutes = require('./workCategoryRoutes');

// API Routes
router.use('/allocations', allocationRoutes);
router.use('/projects', projectRoutes);
router.use('/teams', teamRoutes);
router.use('/engineers', engineerRoutes);
router.use('/categories', workCategoryRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'API OK', timestamp: new Date().toISOString() });
});

module.exports = router;
