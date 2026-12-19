const { protect } = require('../middleware/auth');
const express = require('express');
const { register, login } = require('../controllers/authController');
const { registerRules, loginRules, validate } = require('../validators/authValidator');

const router = express.Router();

router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);
router.get('/me', protect, (req, res) => res.json(req.user));

module.exports = router;