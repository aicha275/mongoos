const mongoose=require("mongoose");
const schema=mongoose.schema;

const productSchema = new schema({
  nameproduct: String, // String is shorthand for {type: String}
  img: String,
  price: Number,
 isAdmin: { type:boolean, default: false },
 
});

const Product = mongoose.model('Product', productSchema);
module.exports=Product