import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import genToken from "../config/token.js";
export const signUp=async (req,res)=>{
    try{
        const name=req.body.name;
        const email=req.body.email;
        const password=req.body.password;
        const existEmail=await User.findOne({email});
        if(existEmail){
            return res.status(400).json({message:"email already exists"});
        }
        if(password.length<6){
            return res.status(400).json({message:"password must be at least 6 characters!"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({
            name,
            email,
            password:hashedPassword
        });
        const token=await genToken(user._id);
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:false 
        });
        res.status(201).json(user);
    } catch(error){
        return res.status(500).json({message:`sign up error ${error}`});
    }
}

export const Login=async (req,res)=>{
    try{
        const email=req.body.email;
        const password=req.body.password;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"email does not exists!"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"invalid credentials!"});
        }
        const token=await genToken(user._id);
        res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:false 
        });
        res.status(200).json(user);
    } catch(error){
        return res.status(500).json({message:`login error ${error}`});
    }
}

export const logOut=async (req,res)=>{
    try{
        res.clearCookie("token");
        res.status(200).json({message:"logged out successfully!"});   
    }catch(error){
        return res.status(500).json({message:`logout error ${error}`});
    }
}