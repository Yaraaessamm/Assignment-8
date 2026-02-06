import * as userService from "./user.service.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const result = await userService.signupLogic(req.body);
    return res.status(200).json({ Message: "Done SignUp" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const result = await userService.loginLogic(req.body);
    return res.status(result.status).json({
      message: result.message,
      token: result.token,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};


export const updateUser = async (req, res) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res.status(401).json({ message: "Token is required" });
    }

    const decoded = jwt.verify(token, "secret_key");
    const userId = decoded.id;

    const result = await userService.updateLogic(userId, req.body);

    return res
      .status(result.status)
      .json({ message: result.message, user: result.user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Invalid token or server error", error: error.message });
  }
};

export const deleteUser = async (req, res) => {
    try {
     
        const { token } = req.headers;
        if (!token) {
            return res.status(401).json({ message: "Token is required" });
        }

       
        const decoded = jwt.verify(token, 'secret_key');
        const userId = decoded.id;

        
        const result = await userService.deleteLogic(userId);
        
        return res.status(result.status).json({ message: result.message });

    } catch (error) {
        return res.status(500).json({ message: "Invalid token or server error", error: error.message });
    }
};

export const getProfile = async (req, res) => {
    try {
        const { token } = req.headers;
        if (!token) {
            return res.status(401).json({ message: "Token is required" });
        }

        const decoded = jwt.verify(token, 'secret_key');
        const userId = decoded.id;

        const result = await userService.getProfileLogic(userId);
        
        return res.status(result.status).json(result.user ? result.user : { message: result.message });

    } catch (error) {
        return res.status(500).json({ message: "Invalid token or server error", error: error.message });
    }
};