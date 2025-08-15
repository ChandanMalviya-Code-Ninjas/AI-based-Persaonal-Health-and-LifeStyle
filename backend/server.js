import app from "./app.js";
import cloudinary from "cloudinary";
import dotenv from "dotenv";
import { dbConnection } from "./database/dbConnection.js"; // adjust path

// Load environment variables
dotenv.config();

// Configure Cloudinary
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Connect to DB first, then start server
dbConnection()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server listening at port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to database:", err);
    process.exit(1);
  });
