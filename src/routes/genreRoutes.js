const express = require('express');
const { list, getById, create, update, remove } = require('../controllers/genreController');
const { verifyToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Semua pengguna yang login boleh melihat dan mencari.
router.get('/', verifyToken, list);
router.get('/:id', verifyToken, getById);

// Hanya Admin yang boleh mengubah data.
router.post('/', verifyToken, requireRole('admin'), create);
router.put('/:id', verifyToken, requireRole('admin'), update);
router.delete('/:id', verifyToken, requireRole('admin'), remove);

module.exports = router;
