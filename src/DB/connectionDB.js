import mongoose from "mongoose";

const CheckConnectionDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/mongoApp");
    console.log(`DB connect Succefully`);
  } catch (error) {
    console.log(`DB fail connected`, error);
  }
};

export default CheckConnectionDB