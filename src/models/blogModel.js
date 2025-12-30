import mongoose from "mongoose";

const blogSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  content: {
    type: String,
    required: true,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required : true
  },

  featuredImage : {
    url : String,
    public_id : String
  }
} , { timestamps: true });

const Blog = mongoose.model("Blog" , blogSchema)

export default Blog
