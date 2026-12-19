const express = require('express');
const {
  getMonitors, createMonitor, getMonitor, updateMonitor, deleteMonitor,
} = require('../controllers/monitorController');
const { protect } = require('../middleware/auth');
const { monitorRules } = require('../validators/monitorValidator');
const { validate } = require('../validators/authValidator');

const router = express.Router();

router.use(protect); // every route below requires login

router.route('/').get(getMonitors).post(monitorRules, validate, createMonitor);
router.route('/:id').get(getMonitor).put(monitorRules, validate, updateMonitor).delete(deleteMonitor);

module.exports = router;