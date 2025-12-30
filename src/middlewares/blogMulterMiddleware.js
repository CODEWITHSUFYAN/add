import multer from "multer"
import { CloudinaryStorage } from "multer-storage-cloudinary"
import cloudinary from "../config/Cloudinary.js"

const storage = new CloudinaryStorage({
  cloudinary,
  params : {
    folder : "blog_images",
    allowed_formats : ["jpg" , "jpeg" , "png" , "webp"]
  }
})

const upload = multer({ storage: storage })

export default upload