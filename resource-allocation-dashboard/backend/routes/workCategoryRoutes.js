const express = require('express');
const router = express.Router();
const workCategoryController = require('../controllers/workCategoryController_new');

router.get('/', workCategoryController.getCategories);
router.post('/', workCategoryController.createCategory);
router.get('/:id', workCategoryController.getCategory);
router.put('/:id', workCategoryController.updateCategory);
router.delete('/:id', workCategoryController.deleteCategory);

module.exports = router;
