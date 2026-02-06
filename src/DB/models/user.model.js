import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name:{type:String  , required:[true ,"Name Is Required "] , trim:true},
    email:{type:String , unique:true , required:true , lowercase:true},
    password:{type:String , required:[true ,"Password Is Required "]},
    phone:{type:String , required:[true ,"Phone Is Required "]}, 
    age:{type:Number  ,  min:[18 , "min is 18"] , max:[60 , "Max is 60"]}
} ,{
    timestamps:true
}) 


export const userModel= mongoose.models.User || mongoose.model("User" ,userSchema)