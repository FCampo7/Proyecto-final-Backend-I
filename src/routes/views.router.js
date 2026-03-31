import express from "express";
import Product from "../model/products.model.js";
import Cart from "../model/cart.model.js";

export const viewsRouter = express.Router();

viewsRouter.get("/products", async (req, res) => {
	try {
		const { limit = 10, page = 1 } = req.query;

		const data = await Product.paginate({}, { limit, page, lean: true });
		const products = data.docs;
		delete data.docs;

		const links = [];

		for (let i = 1; i <= data.totalPages; i++) {
			links.push({ number: i, link: `?limit=${limit}&page=${i}` });
		}

		res.render("home", { products, links });
	} catch (error) {
		res.status(500).json({
			status: "error",
			message: "No es posible mostrar los productos",
		});
	}
});

viewsRouter.get("/products/:pid", async (req, res) => {
	try {
		const { pid } = req.params;
		const product = await Product.findById(pid).lean();
		if (!product)
			return res
				.status(404)
				.json({ status: "error", message: "Producto no encontrado" });
		res.render("viewDetails", { product });
	} catch (error) {
		res.status(500).json({
			status: "error",
			message: "No es posible mostrar el producto",
		});
	}
});

viewsRouter.get("/carts/:cid", async (req, res) => {
	try {
		const { cid } = req.params;
		const cart = await Cart.findById(cid)
			.populate("products.product")
			.lean();
		if (!cart)
			return res
				.status(404)
				.json({ status: "error", message: "Carrito no encontrado" });

		res.render("viewCart", { products: cart.products });
	} catch (error) {
		res.status(500).json({
			status: "error",
			message: "No es posible mostrar el carrito",
		});
	}
});
