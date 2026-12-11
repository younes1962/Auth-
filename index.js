require('dotenv').config({ quiet: true });
const sequelize = require('./config/database');
const errorHandler = require('./utils/errorHandler');
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const authRoutes = require("./routes/authRoute");



const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use('/api/categories', require('./routes/categoryRoute'));
app.use('/api/products', require('./routes/productRoute'));
app.use("/api/auth", authRoutes);
app.use(errorHandler);

if (process.env.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));

	app.get("*", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}

const startServer = async () => {
	try {
		await sequelize.authenticate();
		await sequelize.sync();
		console.log("Database connected successfully");

		app.listen(PORT, () => {
			console.log("Server is running on port: ", PORT);
		});
	} catch (error) {
		console.error("Unable to connect to the database:", error);
		process.exit(1);
	}
};

startServer();