const express = require('express');

const router = express.Router();

const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

router.get('/', getAllBooks);
router.get('/:book_id', getBookById);
router.post('/', createBook);
router.put('/:book_id', updateBook);
router.delete('/:book_id', deleteBook);

module.exports = router;