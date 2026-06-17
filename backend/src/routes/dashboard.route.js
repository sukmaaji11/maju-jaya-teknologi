const router = require('express').Router();

const dashboardController = require('../controllers/dashboard.controller');

const { authMiddleware } = require('../middlewares/auth.middleware');

const { isAdmin } = require('../middlewares/role.middleware');

router.get('/', authMiddleware, isAdmin, dashboardController.dashboard);

module.exports = router;
