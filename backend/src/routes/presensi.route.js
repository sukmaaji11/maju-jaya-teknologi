const router = require('express').Router();

const presensiController = require('../controllers/presensi.controller');

const { authMiddleware } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/role.middleware');

router.post('/', authMiddleware, isAdmin, presensiController.create);
router.get('/', authMiddleware, presensiController.findAll);
router.get('/:id', authMiddleware, presensiController.findOne);
router.put('/:id', authMiddleware, isAdmin, presensiController.update);
router.delete('/:id', authMiddleware, isAdmin, presensiController.remove);

module.exports = router;
