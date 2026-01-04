const router = require('express').Router();
const { protect, restrictTo } = require('../utils/auth');
const ctrl = require('../controllers/organizerController');

router.get('/summary', protect, restrictTo('organizer','admin'), ctrl.getMySummary);
router.get('/trend', protect, restrictTo('organizer','admin'), ctrl.getMyTrend);
router.get('/events', protect, restrictTo('organizer','admin'), ctrl.getMyEvents);

module.exports = router;

