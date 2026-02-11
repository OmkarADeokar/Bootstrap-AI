const { ResourceAllocation, Engineer, Project, Team, WorkCategory } = require('../models');
const { Op } = require('sequelize');

/**
 * Get all allocations with optional filters
 * Query params: projectId, teamId, engineerId, workCategoryId, startDate, endDate
 */
exports.getAllocations = async (req, res, next) => {
  try {
    const { projectId, teamId, engineerId, workCategoryId, startDate, endDate } = req.query;
    
    const where = {};
    if (projectId) where.project_id = projectId;
    if (teamId) where.team_id = teamId;
    if (engineerId) where.engineer_id = engineerId;
    if (workCategoryId) where.work_category_id = workCategoryId;
    
    if (startDate || endDate) {
      where.allocation_date = {};
      if (startDate) where.allocation_date[Op.gte] = new Date(startDate);
      if (endDate) where.allocation_date[Op.lte] = new Date(endDate);
    }

    const allocations = await ResourceAllocation.findAll({
      where,
      include: [
        { model: Engineer, as: 'engineer', attributes: ['id', 'name', 'email', 'role', 'location'] },
        { model: Project, as: 'project', attributes: ['id', 'name', 'status'] },
        { model: Team, as: 'team', attributes: ['id', 'name'] },
        { model: WorkCategory, as: 'work_category', attributes: ['id', 'name', 'color_code'] }
      ],
      order: [['allocation_date', 'DESC']]
    });

    res.json({
      success: true,
      data: allocations,
      count: allocations.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single allocation
 */
exports.getAllocation = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const allocation = await ResourceAllocation.findByPk(id, {
      include: [
        { model: Engineer, as: 'engineer', attributes: ['id', 'name', 'email', 'role', 'location'] },
        { model: Project, as: 'project', attributes: ['id', 'name', 'status'] },
        { model: Team, as: 'team', attributes: ['id', 'name'] },
        { model: WorkCategory, as: 'work_category', attributes: ['id', 'name', 'color_code'] }
      ]
    });

    if (!allocation) {
      return res.status(404).json({ error: 'Allocation not found' });
    }

    res.json({
      success: true,
      data: allocation
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new allocation
 */
exports.createAllocation = async (req, res, next) => {
  try {
    const {
      project_id,
      team_id,
      engineer_id,
      work_category_id,
      allocation_date,
      fte_allocated,
      hours_allocated,
      allocation_percentage,
      notes
    } = req.body;

    // Validate required fields
    if (!project_id || !engineer_id || !work_category_id || !allocation_date) {
      return res.status(400).json({ 
        error: 'Missing required fields: project_id, engineer_id, work_category_id, allocation_date' 
      });
    }

    const allocation = await ResourceAllocation.create({
      project_id,
      team_id,
      engineer_id,
      work_category_id,
      allocation_date,
      fte_allocated,
      hours_allocated,
      allocation_percentage,
      notes
    });

    // Fetch with associations
    const allocWithAssoc = await ResourceAllocation.findByPk(allocation.id, {
      include: [
        { model: Engineer, as: 'engineer', attributes: ['id', 'name', 'email', 'role', 'location'] },
        { model: Project, as: 'project', attributes: ['id', 'name', 'status'] },
        { model: Team, as: 'team', attributes: ['id', 'name'] },
        { model: WorkCategory, as: 'work_category', attributes: ['id', 'name', 'color_code'] }
      ]
    });

    res.status(201).json({
      success: true,
      data: allocWithAssoc,
      message: 'Allocation created successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update allocation
 */
exports.updateAllocation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const allocation = await ResourceAllocation.findByPk(id);
    if (!allocation) {
      return res.status(404).json({ error: 'Allocation not found' });
    }

    await allocation.update(updates);

    const updatedAlloc = await ResourceAllocation.findByPk(id, {
      include: [
        { model: Engineer, as: 'engineer', attributes: ['id', 'name', 'email', 'role', 'location'] },
        { model: Project, as: 'project', attributes: ['id', 'name', 'status'] },
        { model: Team, as: 'team', attributes: ['id', 'name'] },
        { model: WorkCategory, as: 'work_category', attributes: ['id', 'name', 'color_code'] }
      ]
    });

    res.json({
      success: true,
      data: updatedAlloc,
      message: 'Allocation updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete allocation
 */
exports.deleteAllocation = async (req, res, next) => {
  try {
    const { id } = req.params;

    const allocation = await ResourceAllocation.findByPk(id);
    if (!allocation) {
      return res.status(404).json({ error: 'Allocation not found' });
    }

    await allocation.destroy();

    res.json({
      success: true,
      message: 'Allocation deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get allocations summary by project
 */
exports.getAllocationsByProject = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { startDate, endDate } = req.query;

    const where = { project_id: projectId };
    
    if (startDate || endDate) {
      where.allocation_date = {};
      if (startDate) where.allocation_date[Op.gte] = new Date(startDate);
      if (endDate) where.allocation_date[Op.lte] = new Date(endDate);
    }

    const allocations = await ResourceAllocation.findAll({
      where,
      include: [
        { model: Engineer, as: 'engineer', attributes: ['id', 'name', 'email', 'role', 'location'] },
        { model: Project, as: 'project', attributes: ['id', 'name', 'status'] },
        { model: Team, as: 'team', attributes: ['id', 'name'] },
        { model: WorkCategory, as: 'work_category', attributes: ['id', 'name', 'color_code'] }
      ],
      order: [['allocation_date', 'DESC']]
    });

    // Calculate summary
    const summary = {
      totalFTE: 0,
      totalHours: 0,
      byCategory: {},
      byEngineer: {}
    };

    allocations.forEach(alloc => {
      summary.totalFTE += parseFloat(alloc.fte_allocated || 0);
      summary.totalHours += parseFloat(alloc.hours_allocated || 0);

      const catName = alloc.work_category?.name || 'Unknown';
      if (!summary.byCategory[catName]) {
        summary.byCategory[catName] = { fte: 0, hours: 0, percentage: 0 };
      }
      summary.byCategory[catName].fte += parseFloat(alloc.fte_allocated || 0);
      summary.byCategory[catName].hours += parseFloat(alloc.hours_allocated || 0);
    });

    res.json({
      success: true,
      data: allocations,
      summary,
      count: allocations.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get allocations summary by team
 */
exports.getAllocationsByTeam = async (req, res, next) => {
  try {
    const { teamId } = req.params;
    const { startDate, endDate } = req.query;

    const where = { team_id: teamId };
    
    if (startDate || endDate) {
      where.allocation_date = {};
      if (startDate) where.allocation_date[Op.gte] = new Date(startDate);
      if (endDate) where.allocation_date[Op.lte] = new Date(endDate);
    }

    const allocations = await ResourceAllocation.findAll({
      where,
      include: [
        { model: Engineer, as: 'engineer', attributes: ['id', 'name', 'email', 'role', 'location'] },
        { model: Project, as: 'project', attributes: ['id', 'name', 'status'] },
        { model: Team, as: 'team', attributes: ['id', 'name'] },
        { model: WorkCategory, as: 'work_category', attributes: ['id', 'name', 'color_code'] }
      ],
      order: [['allocation_date', 'DESC']]
    });

    res.json({
      success: true,
      data: allocations,
      count: allocations.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get dashboard summary for a project
 */
exports.getDashboardSummary = async (req, res, next) => {
  try {
    const { projectId, teamId, startDate, endDate } = req.query;

    const where = {};
    if (projectId) where.project_id = projectId;
    if (teamId) where.team_id = teamId;

    if (startDate || endDate) {
      where.allocation_date = {};
      if (startDate) where.allocation_date[Op.gte] = new Date(startDate);
      if (endDate) where.allocation_date[Op.lte] = new Date(endDate);
    }

    const allocations = await ResourceAllocation.findAll({
      where,
      include: [
        { model: Engineer, as: 'engineer', attributes: ['id', 'name', 'role'] },
        { model: WorkCategory, as: 'work_category', attributes: ['id', 'name', 'color_code'] }
      ]
    });

    // Calculate metrics
    const metrics = {
      totalEngineers: new Set(allocations.map(a => a.engineer_id)).size,
      totalFTE: 0,
      totalHours: 0,
      allocations: [],
      categorySummary: {}
    };

    allocations.forEach(alloc => {
      metrics.totalFTE += parseFloat(alloc.fte_allocated || 0);
      metrics.totalHours += parseFloat(alloc.hours_allocated || 0);

      const catName = alloc.work_category?.name || 'Unknown';
      if (!metrics.categorySummary[catName]) {
        metrics.categorySummary[catName] = {
          name: catName,
          color_code: alloc.work_category?.color_code || 'bg-gray-500',
          fte: 0,
          hours: 0,
          percentage: 0,
          trend: '+0%'
        };
      }
      metrics.categorySummary[catName].fte += parseFloat(alloc.fte_allocated || 0);
      metrics.categorySummary[catName].hours += parseFloat(alloc.hours_allocated || 0);
    });

    // Calculate percentages
    Object.values(metrics.categorySummary).forEach(cat => {
      if (metrics.totalFTE > 0) {
        cat.percentage = ((cat.fte / metrics.totalFTE) * 100).toFixed(1) + '%';
      }
    });

    metrics.allocations = Object.values(metrics.categorySummary);

    res.json({
      success: true,
      data: metrics
    });
  } catch (error) {
    next(error);
  }
};
