import { body, validationResult } from "express-validator";
import ApiError from "../utils/ApiError.js";

export const CreateUserValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is requires")
    .isEmail()
    .withMessage("Invalid Email Format"),

  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Name must be atleast 3 characters long"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be atleast 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage(
      "Password must contain at least 1 uppercase, 1 lowercase, 1 number aur 1 special character "
    ),
];

export const LoginUserValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is requires")
    .isEmail()
    .withMessage("Invalid Email Format"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be atleast 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage(
      "Password must contain at least 1 uppercase, 1 lowercase, 1 number aur 1 special character "
    ),
];

export const resetPasswordValidator = [
  body("otp")
    .notEmpty()
    .withMessage("OTP is required")
    .isLength({ max: 6, min: 6 })
    .withMessage("OTP must be 6 digits long"),

  body("email")
    .notEmpty()
    .withMessage("Email is requires")
    .isEmail()
    .withMessage("Invalid Email Format"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be atleast 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage(
      "Password must contain at least 1 uppercase, 1 lowercase, 1 number aur 1 special character "
    ),
];


export const createBlogValidator = [
  body("title")
  .notEmpty()
  .withMessage("Title is required")
  .isLength({min : 5})
  .withMessage("Title must be at least 5 characters long"),

  body("content")
  .notEmpty()
  .withMessage("Content is required")
  .isLength({min : 20})
  .withMessage("Content must be at least 20 characters long"),
]

export const updateBlogValidator = [
  body("title")
  .optional()
  .isLength({min : 5})
  .withMessage("Title must be at least 5 characters long"),

  body("content")
  .optional()
  .isLength({min : 20})
  .withMessage("Content must be at least 20 characters long"),
]

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation Error", errors.array());
  }
  next();
};
