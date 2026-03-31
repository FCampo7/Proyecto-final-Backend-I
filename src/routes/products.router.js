import express from "express";
import Product from "../model/products.model.js";

export const productsRouter = express.Router();

/*
 * *************** *
 *    Productos    *
 * *************** *
 */

productsRouter.get("/", async (req, res) => {
	try {
		const {
			limit = 10,
			page = 1,
			category = null,
			order = "asc",
		} = req.query;

		const filter = category ? { category } : {};

		const sortOrder = order === "asc" ? 1 : -1;

		const data = await Product.paginate(filter, {
			limit,
			page,
			sort: { price: sortOrder },
			select: "-__v -createdAt -updatedAt",
		});

		const products = data.docs;
		delete data.docs;

		res.status(200).json({ status: "success", payload: products, ...data });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

productsRouter.get("/:pid", async (req, res) => {
	try {
		const pid = req.params.pid;
		const product = await Product.findById(pid);
		res.status(200).json({ status: "success", payload: product });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

productsRouter.post("/", async (req, res) => {
	try {
		const product = req.body;
		const newProduct = await Product.create(product);
		res.status(201).json({ status: "success", payload: newProduct });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

productsRouter.put("/:pid", async (req, res) => {
	try {
		const pid = req.params.pid;
		const productData = req.body;

		if (productData.id) {
			return res.status(500).json({
				status: "error",
				message: "No se puede cambiar el id",
			});
		}

		const updatedProduct = await Product.findByIdAndUpdate(
			pid,
			productData,
			{
				new: true,
				runValidators: true,
			},
		);

		if (!updatedProduct)
			return res
				.status(404)
				.json({ status: "error", message: "Producto no encontrado" });

		res.status(200).json({ status: "success", payload: updatedProduct });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});

productsRouter.delete("/:pid", async (req, res) => {
	try {
		const pid = req.params.pid;
		const deletedProduct = await Product.findByIdAndDelete(pid);

		if (!deletedProduct)
			return res
				.status(404)
				.json({ status: "error", message: "Producto no encontrado" });

		const listaActualizada = await Product.find();

		try {
			req.io.emit("productos", listaActualizada);
		} catch (error) {
			console.log(error.message);
		}

		res.status(204).send();
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
});
