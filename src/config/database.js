import mongoose from 'mongoose';
const mongo_uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo_db'
export const connectDB = async()=> {
    try{
        await mongoose.connect(mongo_uri)
        console.log('Successfully connected MONGODB.');
    }catch(err){
        console.log(err)
        process.exit(1);
    }
}