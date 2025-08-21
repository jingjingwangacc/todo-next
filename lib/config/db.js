import mongoose from "mongoose"

export const ConnectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI, { dbName: "todo-app" });
  console.log('Connected to MongoDB');
};
