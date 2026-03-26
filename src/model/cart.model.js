import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/ecommerce");

const cartSchema = new mongoose.Schema(
	{
		products: {
			type: [
				{
					product: {
						type: mongoose.Schema.Types.ObjectId,
						ref: "Product",
					},
					quantity: {
						type: Number,
						required: true,
						min: 1,
					},
				},
			],
			default: [],
		},
	},
	{ timestamps: true },
);

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
