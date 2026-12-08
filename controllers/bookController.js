const { pool } = require('../config/db');

// GET all books
const getAllBooks = async (req, res) => {
    try {
        const [books] = await pool.query(
            'SELECT * FROM books'
        );

        res.status(200).json({
            message: 'Books retrieved successfully.',
            books: books
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Failed to retrieve books.',
            error: error.message
        });
    }
};

// Get a single book using its ID
const getBookById = async (req, res) => {
    try {
        const { book_id } = req.params;

        // Validate book ID
        if (!Number.isInteger(Number(book_id)) || Number(book_id) <= 0) {
            return res.status(400).json({
                message: 'Invalid book ID.'
            });
        }

        // Fetch book from database
        const [books] = await pool.query(
            'SELECT * FROM books WHERE id = ?',
            [book_id]
        );

        // Check whether the book exists
        if (books.length === 0) {
            return res.status(404).json({
                message: 'Book not found.'
            });
        }

        res.status(200).json({
            message: 'Book retrieved successfully.',
            book: books[0]
        });

    } catch (error) {
        console.error('Error retrieving book:', error);

        res.status(500).json({
            message: 'Failed to retrieve book.',
            error: error.message
        });
    }
};

// Create a new book
const createBook = async (req, res) => {
    try {
        const { title, author, genre, publication_year } = req.body;

        // Validate required fields
        if (!title || !author || !genre || publication_year === undefined || publication_year === null) {
            return res.status(400).json({
                message: 'All fields are required: title, author, genre, publication_year.'
            });
        }

        // Validate publication year
        if (!Number.isInteger(Number(publication_year))) {
            return res.status(400).json({
                message: 'Publication year must be a valid integer.'
            });
        }

        // Insert book into database
        const [result] = await pool.query(
            `INSERT INTO books (title, author, genre, publication_year)
             VALUES (?, ?, ?, ?)`,
            [title, author, genre, Number(publication_year)]
        );

        // Retrieve the newly created book
        const [books] = await pool.query(
            'SELECT * FROM books WHERE id = ?',
            [result.insertId]
        );

        res.status(201).json({
            message: 'Book added successfully.',
            book: books[0]
        });

    } catch (error) {
        console.error('Error creating book:', error);

        res.status(500).json({
            message: 'Failed to create book.',
            error: error.message
        });
    }
};

// Update an existing book
const updateBook = async (req, res) => {
    try {
        const { book_id } = req.params;

        const { title, author, genre, publication_year } = req.body || {};

        // Validate book ID
        if (!Number.isInteger(Number(book_id)) || Number(book_id) <= 0) {
            return res.status(400).json({
                message: 'Invalid book ID.'
            });
        }

        // Validate required fields
        if (
            !title || !author || !genre ||
            publication_year === undefined ||
            publication_year === null
        ) {
            return res.status(400).json({
                message: 'All fields are required: title, author, genre, publication_year.'
            });
        }

        // Validate publication year
        if (!Number.isInteger(Number(publication_year))) {
            return res.status(400).json({
                message: 'Publication year must be a valid integer.'
            });
        }

        // Check whether the book exists
        const [existingBooks] = await pool.query(
            'SELECT id FROM books WHERE id = ?',
            [book_id]
        );

        if (existingBooks.length === 0) {
            return res.status(404).json({
                message: 'Book not found.'
            });
        }

        // Update book details
        await pool.query(
            `UPDATE books
             SET title = ?, author = ?, genre = ?, publication_year = ?
             WHERE id = ?`,
            [title, author, genre, Number(publication_year), book_id]
        );

        // Retrieve updated book
        const [updatedBooks] = await pool.query(
            'SELECT * FROM books WHERE id = ?',
            [book_id]
        );

        res.status(200).json({
            message: 'Book updated successfully.',
            book: updatedBooks[0]
        });

    } catch (error) {
        console.error('Error updating book:', error);

        res.status(500).json({
            message: 'Failed to update book.',
            error: error.message
        });
    }
};

// Delete an existing book
const deleteBook = async (req, res) => {
    try {
        const { book_id } = req.params;

        // Validate book ID
        if (!Number.isInteger(Number(book_id)) || Number(book_id) <= 0) {
            return res.status(400).json({
                message: 'Invalid book ID.'
            });
        }

        // Check whether the book exists
        const [books] = await pool.query(
            'SELECT id FROM books WHERE id = ?',
            [book_id]
        );

        if (books.length === 0) {
            return res.status(404).json({
                message: 'Book not found.'
            });
        }

        // Delete the book
        await pool.query(
            'DELETE FROM books WHERE id = ?',
            [book_id]
        );

        res.status(200).json({
            message: 'Book deleted successfully.'
        });

    } catch (error) {
        console.error('Error deleting book:', error);

        res.status(500).json({
            message: 'Failed to delete book.',
            error: error.message
        });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};