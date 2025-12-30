import ApiError from "../utils/ApiError.js";
import asyncHandler from "./asyncHandler.js";
import jwt from "jsonwebtoken"
import User from "../models/userModel.js";

const authMiddleware = asyncHandler(async (req, res, next) => {
  const accessToken = req.cookies.accessToken;

  if (!accessToken) {
    throw new ApiError(401, "Unauthorized");
  }

  const decodedToken = jwt.verify(accessToken , process.env.JWT_ACCESS_SECRET)


  const user = await User.findById(decodedToken.userId).select("-password -__v -refreshToken -otp -otpExpiry")

  if (!user) {
    throw new ApiError(401 , "User not found")
  }

  req.user = user

  next()
});

export default authMiddleware
