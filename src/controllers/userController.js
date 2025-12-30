import transporter from "../config/Nodemailer.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import mailTemplate from "../Template/mailTemplate.js";
import loginAlertTemplate from "../Template/loginTemplate.js";
import otpEmailTemplate from "../Template/OtpTemplate.js";
import User from "../models/userModel.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

export const createUser = async (req, res) => {
  const { name, email, password} = req.body;

  const avatarURL = req.files?.avatar[0]?.path || "";
  const coverImageURL = req.files?.coverImage[0]?.path || "";

  const userFound = await User.findOne({ email });

  if (userFound) {
    throw new ApiError(400, "User already exists with this email");
  }

  const newUser = new User({
    name,
    email,
    password,
    avatar: avatarURL,
    coverImage: coverImageURL,
  });

  const refreshToken = generateRefreshToken(newUser._id);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  newUser.refreshToken = refreshToken;

  await newUser.save();

  await transporter.sendMail({
    from: `"Blog App" <${process.env.SENDER_EMAIL}>`,
    to: email,
    subject: "Welcome To Our Blog Website",
    html: mailTemplate(name),
  });

  res.status(200).json(new ApiResponse(200,"Mail Send Successfully!"));

  const accessToken = generateAccessToken(newUser._id);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 30 * 60 * 1000,
  });

  res
    .status(201)
    .json(new ApiResponse(201, "User created successfully" , newUser));
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "Invalid Email or Password");
  }

  const matchPassword = await user.matchPassword(password);

  if (!matchPassword) {
    throw new ApiError(404, "Invalid Email or Password");
  }

  const refreshToken = generateRefreshToken(user._id);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  user.refreshToken = refreshToken;

  await user.save();

  const accessToken = generateAccessToken(user._id);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 30 * 60 * 1000,
  });

  const loginTime = new Date().toLocaleString("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  await transporter.sendMail({
    from: `"Blog App" <${process.env.SENDER_EMAIL}>`,
    to: email,
    subject: "Login Successfull",
    html: loginAlertTemplate(email, loginTime),
  });

  res.status(201).json(new ApiResponse(201, "User Logged in Successfully"));
};

export const logoutUser = async (req , res) => {
  const user = req.user
  if (!user) {
    throw new ApiError(401 , "Unauthorized : User not found")
  }

  const findUser = User.findById(user._id)

  user.refreshToken = ""

  await user.save()

  res.clearCookie("accessToken")
  res.clearCookie("refreshToken")

  res.status(200).json(new ApiResponse(200 , "User logged out successfully"))

}

export const forgotPassword = async (req , res) => {
  const user = await User.findOne({email : req.body.email})
 
  if (!user) {
    throw new ApiError(404 , "User not found with this email")
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString() // 6 digit OTP

  user.otp = otp
  user.otpExpiry = Date.now() + 10 * 60 * 1000 // 10 minutes

  await user.save()

  await transporter.sendMail({
    from : `"Blog App" <${process.env.SENDER_EMAIL}>`,
    to : user.email,
    subject : "Password Reset OTP",
    html : otpEmailTemplate(user.email , user.otp)
  })
  

  res.status(200).json(new ApiResponse(200 , "OTP send to your email"))

}

export const resetPassword = async (req , res) => {
  const {otp , email , password} = req.body
  const user = await User.findOne({ email })

  if (!user) {
    throw new ApiError(404 , "User not found with this email")
  }

  if (user.otp !== otp || Date.now() > user.otpExpiry) {
    throw new ApiError(400 , "Invalid or expired OTP")
  }

  user.password = password
  user.otp = ""
  user.otpExpiry = ""

  await user.save()

  res.status(200).json(new ApiResponse(200 , "Password reset successfully"))

}

export const refreshToken = async (req , res) => {
  const refreshToken = req.cookies.refreshToken

  if (!refreshToken) {
    throw new ApiError(401 , "Unauthorized No refresh token found")
  }

  const user = await User.findOne({refreshToken})

  if (!user) {
    throw new ApiError("Invalid refresh token")
  }

  const newAccessToken = generateAccessToken(user._id)

  res.cookie("accessToken" , newAccessToken , {
    httpOnly : true,
    secure : process.env.NODE_ENV === "production",
    sameSite : "lax",
    maxAge : 30 * 60 * 1000
  })

  res.status(200).json(new ApiResponse(200 , "Access token refreshed successfully"))
}

export const getUserDetails = async (req , res) => {
  const user = req.user
  res.status(200).json(new ApiResponse(200 , "User details found Successfully" , user))
}