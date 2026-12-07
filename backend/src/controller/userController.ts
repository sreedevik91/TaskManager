import { Request, Response } from "express";
import { UserService } from "../services/userService";


export class UserController {
    constructor(private userService:UserService){}

    async login(req:Request,res:Response){
        try {
            const {username,password}=req.body
            console.log('username:',username,',password:',password);
            const result = await this.userService.login(username,password)
            console.log('userSrvice response in controller:',result);
            
            result.success ? res.status(200).json(result) : res.status(401).json(result)
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async getTasks(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async createTasks(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async getTaskById(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async updateTask(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async deleteTask(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async getSettings(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async addSettings(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

     async updateSettings(req:Request,res:Response){
        try {
            
        } catch (error) {
            console.log(error)
            res.status(500).json({sucess:false, message:'Something went wrong.'})
        }
    }

}