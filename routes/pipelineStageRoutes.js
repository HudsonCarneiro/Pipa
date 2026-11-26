const express = require('express');
const categoryController = require('../controllers/categoryController');

const router = express.Router();

router.get('/categories', categoryController.getAllCategories);
router.get('/cat/:id', categoryController.getCategoryById);
router.post('/cat', categoryController.createCategory);
router.put('/cat/:id', categoryController.updateCategory);
router.delete('/cat/:id', categoryController.deleteCategory);

module.exports = router;