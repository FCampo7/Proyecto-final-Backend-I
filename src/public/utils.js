const createNewCart = async () => {
	const response = await fetch("http://localhost:8080/api/carts", {
		method: "POST",
	});
	const data = await response.json();
	return data.cart._id;
};

const updateCartLink = (cid) => {
	const cartLink = document.getElementById("cart-link");
	if (cartLink) {
		if (cid) {
			cartLink.href = `/carts/${cid}`;
			cartLink.style.display = "inline"; // Por si estaba oculto
		} else {
			cartLink.style.display = "none";
		}
	}
};

document.addEventListener("DOMContentLoaded", () => {
	const cartId = localStorage.getItem("cart-id-my-ecommerce");
	// Llamamos a la función de actualizar enlace con el ID actual (o null)
	updateCartLink(cartId);
});

const addProduct = async (pid) => {
	try {
		let cid = localStorage.getItem("cart-id-my-ecommerce");

		//si el carrito no existe en el localStorage entonces lo creamos y lo guardamos
		if (!cid) {
			cid = await createNewCart();
			//guardamos el id del carrito nuevo en el localStorage
			localStorage.setItem("cart-id-my-ecommerce", cid);
		}

		const response = await fetch(
			`http://localhost:8080/api/carts/${cid}/products/${pid}`,
			{
				method: "POST",
			},
		);
		const data = await response.json();
		console.log(data);
		alert("Producto agregado al carrito");
	} catch (error) {
		console.log("error: ", error);
	}
};

const deleteProduct = async (pid) => {
	try {
		let cid = localStorage.getItem("cart-id-my-ecommerce");

		//si el carrito no existe en el localStorage entonces lo creamos y lo guardamos
		if (!cid) {
			cid = await createNewCart();
			//guardamos el id del carrito nuevo en el localStorage
			localStorage.setItem("cart-id-my-ecommerce", cid);
		}

		const response = await fetch(
			`http://localhost:8080/api/carts/${cid}/products/${pid}`,
			{
				method: "DELETE",
			},
		);
		const data = await response.json();
		console.log(data);
		window.location.reload();
		alert("Producto eliminado del carrito");
	} catch (error) {
		console.log("error: ", error);
	}
};
