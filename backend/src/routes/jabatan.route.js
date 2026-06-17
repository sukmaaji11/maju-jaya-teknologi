const router = require('express').Router();
const jabatanController = require('../controllers/jabatan.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/role.middleware');

router.post('/', authMiddleware, isAdmin, jabatanController.create);
router.get('/', authMiddleware, jabatanController.findAll);
router.get('/:id', authMiddleware, jabatanController.findOne);
router.put('/:id', authMiddleware, isAdmin, jabatanController.update);
router.delete('/:id', authMiddleware, isAdmin, jabatanController.remove);

module.exports = router;
