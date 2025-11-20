const express = require('express');
const { getProdect, getSingleProdect } = require('../controllers/productController');
const router = express.Router();

router.route('/products').get(getProdect);
router.route('/product/:id').get(getSingleProdect);
module.exports = router;