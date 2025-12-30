import express from "express"
import asyncHandler from "../middlewares/asyncHandler.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import {validate , createBlogValidator , updateBlogValidator} from "../middlewares/validatorMiddleware.js"
import isBlocked from "../middlewares/blockCheckMiddleware.js"
import upload from "../middlewares/blogMulterMiddleware.js"
import {createBlog, updateBlog , deleteBlog, getAllBlogs, getAllSingleBlogs, getAllUserBlogs} from "../controllers/blogController.js"
import ownershipCheck from "../middlewares/ownershipCheckMiddleware.js"


const router = express.Router()


router.route("/create").post(
    authMiddleware,
    asyncHandler(isBlocked),
    upload.single("featuredImage"),
    createBlogValidator,
    validate,
    asyncHandler(createBlog)
)

router.route("/update/:id").patch(
    authMiddleware,
    asyncHandler(isBlocked),
    ownershipCheck,
    upload.single("featuredImage"),
    updateBlogValidator,
    validate,
    asyncHandler(updateBlog)
)

router.route("/delete/:id").delete(
    authMiddleware,
    asyncHandler(isBlocked),
    ownershipCheck,
    asyncHandler(deleteBlog)
)

router.route("/get").get(
    asyncHandler(getAllBlogs)
)

router.route("/get/:id").get(
    asyncHandler(getAllSingleBlogs)
)

router.route("/user-posts").get(
    authMiddleware,
    asyncHandler(getAllUserBlogs)
)

export default router