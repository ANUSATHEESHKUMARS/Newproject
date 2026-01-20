import User from '../models/user.js'
import generatetoken from '../utils/generateTokens.js'
import bcrypt from 'bcryptjs'


export const signUp = async(req ,res)=>{
   try{
     const {name , email , password} = req.body
    if(!name || !email || !password){
        return res.status(400).json({message : "enter valid credentials"})
    }
    if(password.length < 6){
        return res.status(400).json({message : "enter valid password"})
    }
    const existingUser = await User.findOne({email})
    if(existingUser){
        res.status(400).json({message : "user alredy registered"})
    }
    const hashpassword = await bcrypt.hash(password , 10)
    const newuser = await User.create({
        name ,
        email,
        password : hashpassword
    })
     generatetoken(res , newuser._id )
    res.status(201).json({
        message : "Signup succesful",
        user:{
            _id : newuser._id,
            name : newuser.name,
            email : newuser.email,
          
        }
        
    })
   }catch(error){
    console.log(error)
    res.status(500).json({message : 'error  while createing user' })
   }
}

export const login = async(req , res) =>{
    const {email , password} = req.body
    if(!email || !password){
        return res.status(400).json({message : "enter valid credentials"})
    }
    const loginuser = await User.findOne({email})
    if(!loginuser){
        return res.status(400).json({message : "Invalid credentials"})
    }
    const isMatch = await bcrypt.compare(password , loginuser.password)
    if(!isMatch){
    return res.status(400).json({message : "password didnt match"})
    }
    generatetoken(res , loginuser._id)
     
    
    res.json({
        message : 'Login sucess',
        
    })
}