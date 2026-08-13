const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Prevents querying with fields not in the schema
    mongoose.set("strictQuery", true);

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`
=========================================
✅ MongoDB Connected Successfully
Host     : ${conn.connection.host}
Database : ${conn.connection.name}
=========================================
`);
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error.message);
    process.exit(1);
  }
};

// MongoDB Events
mongoose.connection.on("connected", () => {
  console.log("🟢 MongoDB connection established.");
});

mongoose.connection.on("disconnected", () => {
  console.log("🟡 MongoDB disconnected.");
});

mongoose.connection.on("error", (err) => {
  console.error("🔴 MongoDB Error:", err.message);
});

// Graceful Shutdown
process.on("SIGINT", async () => {
  await mongoose.connection.close();

  console.log("🔒 MongoDB connection closed.");
  process.exit(0);
});

module.exports = connectDB;