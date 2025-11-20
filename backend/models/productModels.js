const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name:String,
    price:String,
    discription:String,
    ratings:String,
    image:[
        {
            image:String
        }
    ],
    category :String,
    seller:String,
    stock:String
})
const productModels = mongoose.model('Products',productSchema);
module.exports = productModels;