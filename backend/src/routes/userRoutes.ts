import express, { Request, Response } from 'express'
import envConfig from '../config/dotenv'
import { UserController } from '../controller/userController'
import { UserService } from '../services/userService'
import bodyParser from 'body-parser'
import { authenticateToken } from '../middlewares/auth'

envConfig
const userRoute=express()
const router=express.Router()

userRoute.use(express.json())
userRoute.use(bodyParser.urlencoded({extended:true}))

const userService=new UserService()
const userController=new UserController(userService)

router.post('/login',(req:Request,res:Response)=>userController.login(req,res))

router.route('/tasks')
.get(authenticateToken,(req:Request,res:Response)=>userController.getTasks(req,res))
.post(authenticateToken,(req:Request,res:Response)=>userController.createTasks(req,res))

router.route('/tasks/:id')
.get(authenticateToken,(req:Request,res:Response)=>userController.getTaskById(req,res))
.put(authenticateToken,(req:Request,res:Response)=>userController.updateTask(req,res))
.delete(authenticateToken,(req:Request,res:Response)=>userController.deleteTask(req,res))

router.route('/settings')
.get(authenticateToken,(req:Request,res:Response)=>userController.getSettings(req,res))
.post(authenticateToken,(req:Request,res:Response)=>userController.addSettings(req,res))

router.put('/settings/:id',authenticateToken,(req:Request,res:Response)=>userController.updateSettings(req,res))

userRoute.use(router)
userRoute.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});
export default userRoute
