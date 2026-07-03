import mongoose from "mongoose";

export const ConnectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`Database connected successfully : ${conn.connection.host}`);
  } catch (error) {
    console.log(`Error connecting database : ${error.message}`);
  }
};
