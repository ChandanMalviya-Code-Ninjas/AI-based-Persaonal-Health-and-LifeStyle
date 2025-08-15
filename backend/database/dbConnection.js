import mongoose from "mongoose";

export const dbConnection = () => {
  return mongoose.connect(process.env.MONGO_URI, {
    dbName: "Health_AI",
  })
  .then(() => {
    console.log("✅ Connected to database!");
  })
  .catch((error) => {
    console.error("❌ Database connection error:", error);
    process.exit(1); // Optionally exit your app if DB is critical
  });
};
