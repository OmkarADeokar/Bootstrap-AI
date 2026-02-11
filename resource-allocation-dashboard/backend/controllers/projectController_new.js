const { Project, Team, Engineer, ResourceAllocation, WorkCategory } = require('../models');

/**
 * Get all projects with filters
 */
exports.getProjects = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    
    const where = {};
    if (status) where.status = status;
    if (search) {
      where.name = {
        [require('sequelize').Op.iLike]: `%${search}%`
      };
    }

    const projects = await Project.findAll({
      where,
      include: [
        {
          model: Team,
          as: 'teams',
          attributes: ['id', 'name']
        }
      ]
    });

    res.json({
      success: true,
      data: projects,
      count: projects.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single project
 */
exports.getProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const project = await Project.findByPk(id, {
      include: [
        {
          model: Team,
          as: 'teams',
          include: [
            {
              model: Engineer,
              as: 'engineers',
              attributes: ['id', 'name', 'role', 'email']
            }
          ]
        },
        {
          model: ResourceAllocation,
          as: 'allocations',
          include: [
            {
              model: Engineer,
              as: 'engineer',
              attributes: ['id', 'name', 'role']
            },
            {
              model: WorkCategory,
              as: 'work_category',
              attributes: ['id', 'name', 'color']
            }
          ]
        }
      ]
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new project
 */
exports.createProject = async (req, res, next) => {
  try {
    const { name, description, status, start_date, end_date, total_budget } = req.body;

    if (!name || !start_date) {
      return res.status(400).json({ error: 'Name and start_date are required' });
    }

    const project = await Project.create({
      name,
      description,
      status: status || 'active',
      start_date,
      end_date,
      total_budget
    });

    res.status(201).json({
      success: true,
      data: project,
      message: 'Project created successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update project
 */
exports.updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const project = await Project.findByPk(id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await project.update(updates);

    res.json({
      success: true,
      data: project,
      message: 'Project updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete project
 */
exports.deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    const project = await Project.findByPk(id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await project.destroy();

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
