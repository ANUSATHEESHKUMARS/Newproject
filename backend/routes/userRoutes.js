import express from 'express'
import protect from '../middlewares/authMiddleware.js'
import { getAllUser } from '../controller/userController.js'
import { editUser } from '../controller/userController.js'
const router  = express.Router()
router.get('/profile' , protect, (req , res)=>{
    res.status(200).json({
        message : 'wellcome to profile page',
        user : req.user
    })
})
router.get('/getalluser', getAllUser)
router.put('/me' ,protect, editUser)

export default router