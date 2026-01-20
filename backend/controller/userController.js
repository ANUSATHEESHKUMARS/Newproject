import { error } from 'console'
import User from '../models/user.js'
import bcrypt from 'bcryptjs'

export const getAllUser = async(req , res)=>{
    try{
        const users = await User.find().select("-password")
        return res.status(200).json({message : 'userList',count :  users.length,users})
    }catch(error){
        console.log(error.message)
        res.status(400).json({message :"error in fetching user"})
    }

}

export const editUser = async(req , res)=>{
    try{
        const userId = req.body._id
        const {name , email , password} = req.body
        const user = await User.findById(userId)

   if(!user){
      return res.status(400).json({message : 'user not found'})
   }

   if(name) user.name = name
   if(email) user.email = email

   if(password){
    if(password.length < 6){
        return res.status(400).json({message : "Password must be at least 6 characters"})
    }
    user.password = await bcrypt.hash(password , 10)

   }
   const updateduser = await user.save()
   res.json({
    user : {
        _id : updateduser.id,
        name:updateduser.name,
        email : updateduser.email,
        role:updateduser.role
    }
   })
    }catch(error){
        console.log(error)
        res.status(500).json({message : "Failed to update profile"})
    }
}