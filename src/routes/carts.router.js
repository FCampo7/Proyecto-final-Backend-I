import express from "express";
import Cart from "../model/cart.model.js";
import Product from "../model/products.model.js";

export const cartsRouter = express.Router();

/*
 * *************** *
 *     Carrito     *
 * *************** *
 */

cartsRouter.post("/", async (req, res) => {
	try {
		const newCart = await Cart.create({});
		res.status(201).json({ status: "success", cart: newCart });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

cartsRouter.get("/", async (req, res) => {
	try {
		const carts = await Cart.find();
		res.status(200).json({ status: "success", carts });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

cartsRouter.get("/:cid", async (req, res) => {
	try {
		const { cid } = req.params;
		const cart = await Cart.findById(cid).populate("products.product");
		if (!cart)
			return res
				.status(404)
				.json({ status: "error", message: "Carrito no encontrado" });

		res.status(200).json({ status: "success", cart });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

cartsRouter.post("/:cid/products/:pid", async (req, res) => {
	try {
		const { cid, pid } = req.params;
		const quantity = req.body?.quantity || 1;

		if (Number.isNaN(quantity) || quantity <= 0) {
			return res.status(400).json({
				status: "error",
				message: "La cantidad debe ser un número mayor a 0",
			});
		}

		let product;
		try {
			product = await Product.findById(pid).lean();
			if (!product) {
				return res.status(404).json({
					status: "error",
					message: "Producto no encontrado",
				});
			}
		} catch (error) {
			return res.status(500).json({
				status: "error",
				message: "Error al obtener el producto o no fue encontrado",
			});
		}

		let cart;
		try {
			cart = await Cart.findById(cid);
			if (!cart) {
				return res.status(404).json({
					status: "error",
					message: "Carrito no encontrado",
				});
			}
		} catch (error) {
			return res.status(500).json({
				status: "error",
				message: "Error al obtener el carrito o no fue encontrado",
			});
		}

		const productIndex = cart.products.findIndex(
			(product) => product.product.toString() === pid,
		);

		console.log(productIndex);

		if (productIndex !== -1) {
			cart.products[productIndex].quantity += quantity;
		} else {
			cart.products.push({ product: pid, quantity });
		}

		const updatedCart = await cart.save();

		res.status(201).json({
			status: "success",
			cart: updatedCart,
		});
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

cartsRouter.put("/:cid/products/:pid", async (req, res) => {
	try {
		const { cid, pid } = req.params;
		const quantity = req.body?.quantity || 1;

		if (Number.isNaN(quantity) || quantity <= 0) {
			return res.status(400).json({
				status: "error",
				message: "La cantidad debe ser un número mayor a 0",
			});
		}

		let product;
		try {
			product = await Product.findById(pid).lean();
			if (!product) {
				return res.status(404).json({
					status: "error",
					message: "Producto no encontrado",
				});
			}
		} catch (error) {
			return res.status(500).json({
				status: "error",
				message: "Error al obtener el producto o no fue encontrado",
			});
		}

		let cart;
		try {
			cart = await Cart.findById(cid);
			if (!cart) {
				return res.status(404).json({
					status: "error",
					message: "Carrito no encontrado",
				});
			}
		} catch (error) {
			return res.status(500).json({
				status: "error",
				message: "Error al obtener el carrito o no fue encontrado",
			});
		}

		const productIndex = cart.products.findIndex(
			(product) => product.product.toString() === pid,
		);

		console.log(productIndex);

		if (productIndex !== -1) {
			cart.products[productIndex].quantity += quantity;
		} else {
			cart.products.push({ product: pid, quantity });
		}

		const updatedCart = await cart.save();

		res.status(201).json({
			status: "success",
			cart: updatedCart,
		});
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

cartsRouter.put("/:cid", async (req, res) => {
	try {
		const { cid } = req.params;
		const products = req.body?.products || [];

		if (!Array.isArray(products)) {
			return res.status(400).json({
				status: "error",
				message: "Los productos deben ser un array",
			});
		}

		const updatedCart = await Cart.findByIdAndUpdate(
			cid,
			{ $set: { products } },
			{ new: true },
		);

		if (!updatedCart)
			return res
				.status(404)
				.json({ status: "error", message: "Carrito no encontrado" });

		res.status(200).json({ status: "success", cart: updatedCart });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

cartsRouter.delete("/:cid/products/:pid", async (req, res) => {
	try {
		const { cid, pid } = req.params;

		const updatedCart = await Cart.findByIdAndUpdate(
			cid,
			{ $pull: { products: { product: pid } } },
			{ new: true },
		);

		if (!updatedCart)
			return res
				.status(404)
				.json({ status: "error", message: "Carrito no encontrado" });

		res.status(200).json({ status: "success", cart: updatedCart });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

cartsRouter.delete("/:cid", async (req, res) => {
	try {
		const { cid } = req.params;
		const updatedCart = await Cart.findByIdAndUpdate(
			cid,
			{ $set: { products: [] } },
			{ new: true },
		);
		if (!updatedCart)
			return res
				.status(404)
				.json({ status: "error", message: "Carrito no encontrado" });
		res.status(200).json({ status: "success", cart: updatedCart });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});
