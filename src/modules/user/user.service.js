import { userModel } from "../../DB/models/user.model.js";
import bcrypt from "bcryptjs";
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";

export const signupLogic = async (inputs) => {
  const { name, email, password, phone, age } = inputs;

  const isExist = await userModel.findOne({ email });
  if (isExist) {
    return { status: 409, message: "Email Already Exists" };
  }
  
  const hashedPassword = bcrypt.hashSync(password, 8);

  const encryptedPhone = CryptoJS.AES.encrypt(phone, "secret_key");
  const newUser = await userModel.create({
    name,
    email,
    password: hashedPassword,
    phone: encryptedPhone,
    age,
  });
  return { status: 201, message: "User added successfully.", user: newUser };
};

export const loginLogic = async (inputs) => {
  const { email, password } = inputs;

  const user = await userModel.findOne({ email });
  if (!user) {
    return { status: 404, message: "Invalid email or password" };
  }
  
  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    return { status: 401, message: "Invalid email or password" };
  }
  const token = jwt.sign(
    { id: user._id },
    "secret_key", 
    { expiresIn: "1h" },
  );
  return {
    status: 200,
    message: "Login successful",
    token,
  };
};

export const updateLogic = async (userId, data) => {
    const { name, email, age } = data;

    if (email) {
        const isExist = await userModel.findOne({ email, _id: { $ne: userId } });
        if (isExist) {
            return { status: 409, message: "Email already exists." };
        }
    }

    const updatedUser = await userModel.findByIdAndUpdate(
        userId,
        { name, email, age },
        { new: true } 
    );

    if (!updatedUser) {
        return { status: 404, message: "User not found" };
    }

    return { status: 200, message: "User updated", user: updatedUser };
};

export const deleteLogic = async (userId) => {
    const deletedUser = await userModel.findByIdAndDelete(userId);

    if (!deletedUser) {
        return { status: 404, message: "User not found" };
    }

    return { status: 200, message: "User deleted" };
};
export const getProfileLogic = async (userId) => {
    const user = await userModel.findById(userId);

    if (!user) {
        return { status: 404, message: "User not found" };
    }

    return { status: 200, user };
};