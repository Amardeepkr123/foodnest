const express = require('express');
const {
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood
} = require('../controllers/foodController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');
const router = express.Router();

// @route   GET /api/foods
// @access  Public
router.get('/', getAllFoods);

// @route   GET /api/foods/:id
// @access  Public
router.get('/:id', getFoodById);

// @route   POST /api/foods
// @access  Private/Admin
router.post('/', authMiddleware, adminMiddleware, createFood);

// @route   PUT /api/foods/:id
// @access  Private/Admin
router.put('/:id', authMiddleware, adminMiddleware, updateFood);

// @route   DELETE /api/foods/:id
// @access  Private/Admin
router.delete('/:id', authMiddleware, adminMiddleware, deleteFood);

// @route   POST /api/foods/upload
// @access  Private/Admin
router.post('/upload', 
  authMiddleware, 
  adminMiddleware,
  upload.single('image'),
  (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No image file uploaded'
        });
      }
      
      res.json({
        success: true,
        message: 'Image uploaded successfully',
        imageUrl: `/uploads/${req.file.filename}`
      });
    } catch (error) {
      console.error('Image upload error:', error);
      res.status(500).json({
        success: false,
        message: 'Error uploading image',
        error: error.message
      });
    }
  }
);

module.exports = router;