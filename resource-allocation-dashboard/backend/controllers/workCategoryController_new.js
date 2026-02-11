const { WorkCategory, ResourceAllocation } = require('../models');

/**
 * Get all work categories
 */
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await WorkCategory.findAll({
      include: [
        {
          model: ResourceAllocation,
          as: 'allocations',
          attributes: ['id']
        }
      ],
      order: [['name', 'ASC']]
    });

    res.json({
      success: true,
      data: categories,
      count: categories.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single work category
 */
exports.getCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const category = await WorkCategory.findByPk(id, {
      include: [
        {
          model: ResourceAllocation,
          as: 'allocations'
        }
      ]
    });

    if (!category) {
      return res.status(404).json({ error: 'Work category not found' });
    }

    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new work category
 */
exports.createCategory = async (req, res, next) => {
  try {
    const { name, description, color_code } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const category = await WorkCategory.create({
      name,
      description,
      color_code: color_code || 'bg-gray-500'
    });

    res.status(201).json({
      success: true,
      data: category,
      message: 'Work category created successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update work category
 */
exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const category = await WorkCategory.findByPk(id);
    if (!category) {
      return res.status(404).json({ error: 'Work category not found' });
    }

    await category.update(updates);

    res.json({
      success: true,
      data: category,
      message: 'Work category updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete work category
 */
exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await WorkCategory.findByPk(id);
    if (!category) {
      return res.status(404).json({ error: 'Work category not found' });
    }

    await category.destroy();

    res.json({
      success: true,
      message: 'Work category deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
