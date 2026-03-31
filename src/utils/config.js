import dotenv from "dotenv";
dotenv.config();

const MONGO_HOST = process.env.MONGO_HOST || "localhost";
const MONGO_PORT = process.env.MONGO_PORT || 27017;
const MONGO_DB = process.env.MONGO_DB || "ecommerce";
const MONGO_URI =
	process.env.MONGO_URI ||
	`mongodb://${MONGO_HOST}:${MONGO_PORT}/${MONGO_DB}`;

export default MONGO_URI;
