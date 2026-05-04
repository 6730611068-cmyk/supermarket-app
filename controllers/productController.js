const fs = require('fs');
const path = require('path');
const Product = require('../models/product.model');

exports.index = (req, res) => {
    Product.getAll((err, result) => {
        if (err) {
            res.redirect('/');
        }
        res.render('index.ejs', {
            title: "Supermarket Admin | สินค้าทั้งหมด",
            products: result,
            success: req.query.success
        });
    });
};

exports.createForm = (req, res) => {
    res.render('create.ejs', {
        title: "เพิ่มสินค้าใหม่",
        message: ''
    });
};

exports.createProduct = (req, res) => {
    if (!req.file) {
        return res.render('create.ejs', {
            title: "เพิ่มสินค้าใหม่",
            message: 'กรุณาอัปโหลดรูปภาพ'
        });
    }

    let { name, category, price, stock } = req.body;
    let imageName = req.file.filename;

    Product.create(name, category, price, stock, imageName, (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.redirect('/?success=1');
    });
};

exports.editForm = (req, res) => {
    Product.getById(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.render('edit.ejs', {
            title: "แก้ไขสินค้า",
            product: result[0],
            message: ''
        });
    });
};

exports.updateProduct = (req, res) => {
    let productId = req.params.id;
    let { name, category, price, stock } = req.body;
    let oldImage = req.body.old_image;
    let uploadedFile = req.file;

    let imageName = oldImage;
    if (uploadedFile) {
        imageName = uploadedFile.filename;
        fs.unlink(`public/uploads/${oldImage}`, (err) => {
            if (err) console.log('ไม่พบไฟล์เก่า');
        });
    }

    Product.update(productId, name, category, price, stock, imageName, (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        res.redirect('/?success=2');
    });
};

exports.deleteProduct = (req, res) => {
    let productId = req.params.id;

    Product.getImage(productId, (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }
        let image = result[0].image;
        if (image) {
            fs.unlink(`public/uploads/${image}`, (err) => {
                if (err) console.log('ไม่พบไฟล์');
            });
        }
        Product.delete(productId, (err, result) => {
            if (err) {
                return res.status(500).send(err);
            }
            res.redirect('/');
        });
    });
};