const express = require('express');
const { list, detail } = require('../controllers/manhwaController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Semua pengguna yang login boleh melihat, mencari, dan memfilter.
router.get('/', verifyToken, list);
router.get('/:id', verifyToken, detail);

module.exports = router;
