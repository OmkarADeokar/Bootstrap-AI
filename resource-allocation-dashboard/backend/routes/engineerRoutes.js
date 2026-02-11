const express = require('express');
const router = express.Router();
const engineerController = require('../controllers/engineerController_new');

router.get('/', engineerController.getEngineers);
router.post('/', engineerController.createEngineer);
router.get('/:id', engineerController.getEngineer);
router.put('/:id', engineerController.updateEngineer);
router.delete('/:id', engineerController.deleteEngineer);

module.exports = router;
