import cloudinary from "../config/Cloudinary.js"
import Blog from "../models/blogModel.js"
import ApiResponse from "../utils/ApiResponse.js"

export const createBlog = async (req , res) => {
    // console.log(req.body)
    // console.log(req.file)

    const {title , content} = req.body
    const featuredImage = req.file ? req.file.path : ""
    const imagePublicId = req.file ? req.file.filename : ""

    const newBlog = new Blog({
        title,
        content,
        userId : req.user._id,
        featuredImage : {
            url : featuredImage,
            public_id : imagePublicId
        }
    })

    await newBlog.save()

    res.status(201).json(new ApiResponse(201 , "Blog Created Successfully" ,  {
        blog : newBlog,
        authorName : req.user.name
    }))

}

export const updateBlog = async (req , res) => {
    const {title , content} = req.body
    const featuredImage = req.file ? req.file.path : req.blog.featuredImage

    const publicId = req.file ? req.file.filename : req.blog.featuredImage.public_id

    if (req.file && req.blog.featuredImage.public_id) {
        await cloudinary.uploader.destroy(req.blog.featuredImage.public_id)
    }

    const updateBlog = await Blog.findByIdAndUpdate(
        req.params.id,
        {
            title : title || req.blog.title,
            content : content || req.blog.content,
            featuredImage : {
                url : featuredImage,
                public_id : publicId
            }
        },
        { new : true }
    )

    res.status(200).json(new ApiResponse(200 , "Blog Updated Successfully" , {
        blog : updateBlog,
        authorName : req.user.name
    }))

}

export const deleteBlog = async (req , res) => {
    if (req.blog.featuredImage.public_id) {
        await cloudinary.uploader.destroy(req.blog.featuredImage.public_id)
    }

    await Blog.findByIdAndDelete(req.params.id)

    res.status(200).json(new ApiResponse(200 , "Blog Deleted Successfully" , {
        blog : req.blog,
        authorName : req.user.name
    }))

}

export const getAllBlogs = async (req , res) => {
    const blogs = await Blog.find().populate("userId" , "name email")
    res.status(200).json(new ApiResponse(200 , "Blogs Fetched Successfully" , blogs))
}

export const getAllSingleBlogs = async (req , res) => {
    const blog = await Blog.findById(req.params.id).populate("userId" , "name email")
    res.status(200).json(new ApiResponse(200 , "Blogs Fetched Successfully" , blog))
}

export const getAllUserBlogs = async (req , res) => {
    const blogs = await Blog.find({ userId : req.user._id }).populate("userId" , "name email")
    res.status(200).json(new ApiResponse(200 , "User blogs fetched successfully" , blogs))
}