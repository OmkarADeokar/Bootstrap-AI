const { Engineer, Team, ResourceAllocation } = require('../models');

/**
 * Get all engineers
 */
exports.getEngineers = async (req, res, next) => {
  try {
    const { teamId, role, location, search, isActive } = req.query;
    
    const where = {};
    if (teamId) where.team_id = teamId;
    if (role) where.role = role;
    if (location) where.location = location;
    if (isActive !== undefined) where.is_active = isActive === 'true';
    
    if (search) {
      where.name = {
        [require('sequelize').Op.iLike]: `%${search}%`
      };
    }

    const engineers = await Engineer.findAll({
      where,
      include: [
        {
          model: Team,
          as: 'team',
          attributes: ['id', 'name']
        }
      ],
      order: [['name', 'ASC']]
    });

    res.json({
      success: true,
      data: engineers,
      count: engineers.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single engineer
 */
exports.getEngineer = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const engineer = await Engineer.findByPk(id, {
      include: [
        {
          model: Team,
          as: 'team'
        },
        {
          model: ResourceAllocation,
          as: 'allocations'
        }
      ]
    });

    if (!engineer) {
      return res.status(404).json({ error: 'Engineer not found' });
    }

    res.json({
      success: true,
      data: engineer
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new engineer
 */
exports.createEngineer = async (req, res, next) => {
  try {
    const { name, email, role, location, team_id, hourly_rate, fte_percentage } = req.body;

    if (!name || !email || !role || !location) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, email, role, location' 
      });
    }

    const engineer = await Engineer.create({
      name,
      email,
      role,
      location,
      team_id,
      hourly_rate,
      fte_percentage: fte_percentage || 100
    });

    const engineerWithTeam = await Engineer.findByPk(engineer.id, {
      include: [{ model: Team, as: 'team' }]
    });

    res.status(201).json({
      success: true,
      data: engineerWithTeam,
      message: 'Engineer created successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update engineer
 */
exports.updateEngineer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const engineer = await Engineer.findByPk(id);
    if (!engineer) {
      return res.status(404).json({ error: 'Engineer not found' });
    }

    await engineer.update(updates);

    const updatedEngineer = await Engineer.findByPk(id, {
      include: [{ model: Team, as: 'team' }]
    });

    res.json({
      success: true,
      data: updatedEngineer,
      message: 'Engineer updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete engineer
 */
exports.deleteEngineer = async (req, res, next) => {
  try {
    const { id } = req.params;

    const engineer = await Engineer.findByPk(id);
    if (!engineer) {
      return res.status(404).json({ error: 'Engineer not found' });
    }

    await engineer.destroy();

    res.json({
      success: true,
      message: 'Engineer deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
