import mongoose from "mongoose";
import Product from "../model/products.model.js";
import Cart from "../model/cart.model.js";
import MONGO_URI from "../utils/config.js";

const seedProducts = [
	{
		title: "Remera Oversize Black",
		description:
			"Remera de algodón 100% negro con corte oversize y cuello redondo.",
		price: 15000,
		code: "REM-001",
		stock: 50,
		category: "Ropa",
		thumbnails: ["/images/remera-black-front.png"],
	},
	{
		title: "Jeans Slim Fit Blue",
		description:
			"Pantalón de jean azul con corte slim fit, tiro medio y elastizado.",
		price: 25000,
		code: "JEAN-001",
		stock: 30,
		category: "Ropa",
		thumbnails: ["/images/jean-blue-1.png"],
	},
	{
		title: "Zapatillas Urban White",
		description:
			"Zapatillas urbanas de cuero sintético blanco con suela de goma.",
		price: 35000,
		code: "ZAP-001",
		stock: 20,
		category: "Calzado",
		thumbnails: ["/images/zap-white-1.png"],
	},
	{
		title: "Gorra Snapback Grey",
		description: "Gorra con visera plana color gris con bordado frontal.",
		price: 8000,
		code: "ACC-001",
		stock: 100,
		category: "Accesorios",
		thumbnails: ["/images/gorra-grey.png"],
	},
	{
		title: "Campera de Abrigo",
		description: "Campera térmica impermeable ideal para el invierno.",
		price: 45000,
		code: "CAMP-001",
		stock: 15,
		category: "Ropa",
		thumbnails: ["/images/campera-1.png"],
	},
	{
		title: "Bermuda Cargo Beige",
		description:
			"Bermuda de gabardina color beige con múltiples bolsillos.",
		price: 18000,
		code: "BER-001",
		stock: 40,
		category: "Otros",
		thumbnails: ["/images/bermuda-beige.png"],
	},
	{
		title: "Zapatos Formales Brown",
		description:
			"Zapatos de cuero legítimo color marrón para ocasiones especiales.",
		price: 55000,
		code: "ZAP-002",
		stock: 10,
		category: "Calzado",
		thumbnails: ["/images/zapatos-brown.png"],
	},
	{
		title: "Cinturón de Cuero Black",
		description: "Cinturón de cuero vacuno negro con hebilla metálica.",
		price: 6000,
		code: "ACC-002",
		stock: 60,
		category: "Accesorios",
		thumbnails: ["/images/cinturon-black.png"],
	},
	{
		title: "Sudadera Hoodie Grey",
		description: "Buzo con capucha de frisa invisible color gris melange.",
		price: 22000,
		code: "BUZO-001",
		stock: 25,
		category: "Ropa",
		thumbnails: ["/images/hoodie-grey.png"],
	},
	{
		title: "Medias Pack x3",
		description: "Pack de 3 pares de medias de algodón blancas.",
		price: 4000,
		code: "ACC-003",
		stock: 200,
		category: "Accesorios",
		thumbnails: ["/images/medias-pack.png"],
	},
];

const seedDB = async () => {
	try {
		console.log("Conectando a la base de datos...");
		// La conexión ya se realiza en los modelos, pero nos aseguramos aquí
		if (mongoose.connection.readyState === 0) {
			await mongoose.connect(MONGO_URI);
		}

		console.log("Limpiando colecciones...");
		await Product.deleteMany({});
		await Cart.deleteMany({});

		console.log("Insertando productos...");
		const createdProducts = await Product.insertMany(seedProducts);
		console.log(`${createdProducts.length} productos insertados.`);

		console.log("Creando carrito inicial...");
		const newCart = await Cart.create({
			products: [
				{
					product: createdProducts[0]._id,
					quantity: 2,
				},
				{
					product: createdProducts[1]._id,
					quantity: 1,
				},
			],
		});
		console.log("Carrito inicial creado con ID:", newCart._id);

		console.log("¡Seeding completado con éxito!");
	} catch (error) {
		console.error("Error durante el seeding:", error.message);
	} finally {
		await mongoose.connection.close();
		console.log("Conexión cerrada.");
		process.exit(0);
	}
};

seedDB();
