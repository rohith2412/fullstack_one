const { models, Schema , model} = require("mongoose")

const ProductSchema = new Schema({
    name: String,
    price:String
})

const Product = models.Product || model("Product", ProductSchema);
export default Product;