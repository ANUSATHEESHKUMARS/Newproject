import mongoose from "mongoose";
const connectDB = async()=>{
    try{
        const connect = await mongoose.connect(process.env.MONGO_URI)
        console.log(`mongodb connection : ${connect.connection.host} `)
    }catch(error){
        console.log('failed to connect with mongodb',error.message)
        process.exit(1)
    }
    
}
export default connectDB