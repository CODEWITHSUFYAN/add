import ApiError from "../utils/ApiError.js"

const isBlocked = (req , res , next) => {
    if (req.user.isBlocked === true) {
        throw new ApiError(401 , "Your account has been blocked , you cannot perform this action")
    }
    next()
}

export default isBlocked