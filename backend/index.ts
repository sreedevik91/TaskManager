import express from 'express'
import userRoute from './src/routes/userRoutes'
import { dbConnection } from './src/config/db'
import cors from 'cors'

const app=express()

app.use(cors({
    origin: 'http://localhost:4200',
    credentials:true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    
}))

app.use('/', userRoute)

app.listen(3000, async (err)=>{
if(err){
    console.log(err)
    return
}
console.log('Server running on 3000');

try {
    await dbConnection()
} catch (error) {
    console.log('Database connection error: ', error);
    
}
})