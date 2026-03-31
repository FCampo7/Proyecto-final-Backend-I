import mongoose from "mongoose";
import MONGO_URI from "../utils/config.js";

mongoose.connect(MONGO_URI);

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
