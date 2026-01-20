
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import app from './app.js'
dotenv.config()
connectDB()





app.listen(3000 , ()=>{
    console.log('server is running')
})
