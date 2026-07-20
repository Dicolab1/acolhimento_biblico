const express = require('express');
const { showHome } = require('../controllers/home.controller');
const { createComfort } = require('../controllers/comfort.controller');
const { getBibles } = require('../controllers/bible.controller');

const router = express.Router();

router.get('/', showHome);
router.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));
router.post('/api/comfort', createComfort);
router.get('/api/bibles', getBibles);

module.exports = router;
