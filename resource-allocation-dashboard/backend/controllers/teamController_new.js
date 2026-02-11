const { Team, Project, Engineer, ResourceAllocation } = require('../models');

/**
 * Get all teams
 */
exports.getTeams = async (req, res, next) => {
  try {
    const { projectId, search } = req.query;
    
    const where = {};
    if (projectId) where.project_id = projectId;
    if (search) {
      where.name = {
        [require('sequelize').Op.iLike]: `%${search}%`
      };
    }

    const teams = await Team.findAll({
      where,
      include: [
        {
          model: Engineer,
          as: 'engineers',
          attributes: ['id', 'name', 'role', 'email', 'location']
        },
        {
          model: Project,
          as: 'project',
          attributes: ['id', 'name']
        }
      ]
    });

    res.json({
      success: true,
      data: teams,
      count: teams.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single team
 */
exports.getTeam = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const team = await Team.findByPk(id, {
      include: [
        {
          model: Engineer,
          as: 'engineers'
        },
        {
          model: Project,
          as: 'project'
        },
        {
          model: ResourceAllocation,
          as: 'allocations'
        }
      ]
    });

    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }

    res.json({
      success: true,
      data: team
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new team
 */
exports.createTeam = async (req, res, next) => {
  try {
    const { name, project_id, description } = req.body;

    if (!name || !project_id) {
      return res.status(400).json({ error: 'Name and project_id are required' });
    }

    const team = await Team.create({
      name,
      project_id,
      description
    });

    const teamWithAssoc = await Team.findByPk(team.id, {
      include: [
        { model: Engineer, as: 'engineers' },
        { model: Project, as: 'project' }
      ]
    });

    res.status(201).json({
      success: true,
      data: teamWithAssoc,
      message: 'Team created successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update team
 */
exports.updateTeam = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const team = await Team.findByPk(id);
    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }

    await team.update(updates);

    const updatedTeam = await Team.findByPk(id, {
      include: [
        { model: Engineer, as: 'engineers' },
        { model: Project, as: 'project' }
      ]
    });

    res.json({
      success: true,
      data: updatedTeam,
      message: 'Team updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete team
 */
exports.deleteTeam = async (req, res, next) => {
  try {
    const { id } = req.params;

    const team = await Team.findByPk(id);
    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }

    await team.destroy();

    res.json({
      success: true,
      message: 'Team deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
