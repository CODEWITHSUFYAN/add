import Blog from "../models/blogModel.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "./asyncHandler.js";

const ownershipCheck = asyncHandler(async (req, res, next) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  // Admin bypass
  if (req.user.role === "admin") {
    req.blog = blog;
    return next();
  }

  // Ownership check
  if (blog.userId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You do not have permission to perform this action");
  }

  req.blog = blog;
  next();
});

export default ownershipCheck;
