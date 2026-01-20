import jwt from 'jsonwebtoken'
import User from '../models/user.js'

 const protect = async(req , res , next)=>{
    try{
       const token = req.cookies.token
        if(!token){
            return res.status(401).json({message : 'not autherised'})
        }
        const decode = jwt.verify(token , process.env.JWT_SECRET)
        req.user = await User.findById(decode.id).select("-password")
        next()
    }catch(error){
        console.log('invalid user')
        res.status(401).json({message : 'token Not valid'})
    }
}
export default protect