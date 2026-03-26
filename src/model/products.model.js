import mongoose from "mongoose";
import paginate from "mongoose-paginate-v2";

mongoose.connect("mongodb://localhost:27017/ecommerce");

const productsSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
			minLength: 5,
			maxLength: 100,
		},
		description: {
			type: String,
			required: true,
			minLength: 10,
			maxLength: 500,
		},
		price: {
			type: Number,
			required: true,
			min: 0,
		},
		code: {
			type: String,
			required: true,
			trim: true,
			uppercase: true,
		},
		stock: {
			type: Number,
			required: true,
			min: 0,
		},
		category: {
			type: String,
			required: true,
			enum: ["Ropa", "Calzado", "Accesorios", "Otros"],
		},
		thumbnails: {
			type: Array,
			default: [],
		},
		status: {
			type: Boolean,
			default: true,
		},
	},
	{ timestamps: true },
);

productsSchema.plugin(paginate);

productsSchema.index({ price: 1 });
productsSchema.index({ title: 1 }, { unique: true });
productsSchema.index({ code: 1 }, { unique: true });
productsSchema.index({ description: text });
productsSchema.index({ category: 1 });

const Product = mongoose.model("Product", productsSchema);

export default Product;
