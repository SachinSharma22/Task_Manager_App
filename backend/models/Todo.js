import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId, //reference to the user
        ref:'User',
        required:true,
    },
    title:{
        type:String,
        required:true,
    },
    completed:{
        type:Boolean,
        default:false,
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

const Todo = mongoose.model('Todo',todoSchema);
export default Todo;