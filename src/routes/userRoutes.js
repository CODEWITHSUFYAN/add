import express from "express";
import {
  createUser,
  forgotPassword,
  loginUser,
  logoutUser,
  resetPassword,
  refreshToken,
  getUserDetails,
} from "../controllers/userController.js";
import upload from "../middlewares/userMulterMiddleware.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import {
  CreateUserValidator,
  validate,
  LoginUserValidator,
  resetPasswordValidator,
} from "../middlewares/validatorMiddleware.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

const imageFields = [
  { name: "avatar", maxCount: 1 },
  { name: "coverImage", maxCount: 1 },
];

router
  .route("/create")
  .post(
    upload.fields(imageFields),
    CreateUserValidator,
    validate,
    asyncHandler(createUser)
  );

router.route("/login").post(
    LoginUserValidator,
    validate, 
    asyncHandler(loginUser)
);

router.route("/logout").post(
    authMiddleware, 
    asyncHandler(logoutUser)
);

router.route("/forgot-password").post(
    asyncHandler(forgotPassword)
);

router.route("/reset-password").post(
    resetPasswordValidator, 
    validate, 
    asyncHandler(resetPassword)
);

router.route("/user-details").get(
    authMiddleware, 
    asyncHandler(getUserDetails)
);

router.route("/refresh-token").get(
    asyncHandler(refreshToken)
);

export default router;
