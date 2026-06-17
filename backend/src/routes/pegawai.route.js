const router = require('express').Router();
const pegawaiController = require('../controllers/pegawai.controller');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/role.middleware');

router.post('/', authMiddleware, isAdmin, pegawaiController.create);

router.get('/', authMiddleware, pegawaiController.findAll);
router.get('/:id', authMiddleware, pegawaiController.findOne);
router.get('/:id/gaji', authMiddleware, pegawaiController.gaji);

router.put('/:id', authMiddleware, isAdmin, pegawaiController.update);

router.delete('/:id', authMiddleware, isAdmin, pegawaiController.remove);

module.exports = router;
