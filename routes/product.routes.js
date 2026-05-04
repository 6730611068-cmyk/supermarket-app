const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const productController = require('../controllers/productController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/');
    },
    filename: (req, file, cb) => {
        let ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    }
});

const upload = multer({ storage });

router.get('/', productController.index);
router.get('/product/create', productController.createForm);
router.get('/product/edit/:id', productController.editForm);
router.get('/product/delete/:id', productController.deleteProduct);

router.post('/product/create', upload.single('image'), productController.createProduct);
router.post('/product/edit/:id', upload.single('image'), productController.updateProduct);

module.exports = router;