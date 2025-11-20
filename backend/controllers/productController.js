const ProductModel = require('../models/productModels')
exports.getProdect= async(req,res,next)=>{
   const product =  await ProductModel.find({});
    res.json({
        success:true,
        product
    })
}
exports.getSingleProdect= async(req,res,next)=>{
    try {
    const singleproduct = await ProductModel.findById(req.params.id);
    res.json({
        success:true,
        singleproduct
    })
    } catch (error) {
        res.json({
        success:false,
        message:'your product is not define'
    })
    }
   
}
