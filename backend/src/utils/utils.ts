import { db } from "../config/db";
import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken'
import { User } from '../model/interfaces'
import envConfig from '../config/dotenv'
import bcrypt from 'bcryptjs'

envConfig
const getToken = async (data:User)=>{
    try {
        if(!process.env.JWT_SECRET) return
        const payload:JwtPayload = {
            id:data.id,
            role:data.role
        }
        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {
                expiresIn: (process.env.JWT_EXPIRES_IN ?? '1h') as SignOptions['expiresIn']
            }
        )
        return token
    } catch (error) {
        console.log('Error in generating token:', error);
    }
}

const initializeDatabase= async ()=>{
    try {
    await db.query(`CREATE DATABASE IF NOT EXISTS taskManager`)

        console.log('Database created successfully');

        // Select the database for subsequent queries
        await db.query(`USE taskManager`);

        // Create table
        await db.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                role ENUM('Admin', 'User') DEFAULT 'User'
            )
            `)
        console.log('Users table created successfully');
        // await addAdmin()
        await db.query(`
            CREATE TABLE IF NOT EXISTS tasks (
                id INT AUTO_INCREMENT PRIMARY KEY,
                task_title VARCHAR(255) NOT NULL,
                description TEXT,
                story_points INT DEFAULT 0,
                priority ENUM(
                    'Low',
                    'Medium',
                    'High',
                    'Critical'
                ) DEFAULT 'Medium',
                planned_date DATE,
                due_date DATE,
                status ENUM(
                    'To Do',
                    'In Progress',
                    'Done'
                ) DEFAULT 'To Do',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        console.log('Tasks table created successfully');
        
    } catch (error) {
        console.log('Error creating tasks table:', error);
    }
}

const addAdmin=async()=>{
    try {
        // Check whether default user already exists
        const [existingUser] = await db.execute<User[]>(
            'SELECT id FROM users WHERE name = ?',
            ['admin']
        );

        if (existingUser.length === 0) {

            const hashedPassword = await bcrypt.hash('Admin@123', await bcrypt.genSalt(10));

            await db.execute(
                `INSERT INTO users (name, password, role)
                 VALUES (?, ?, ?)`,
                ['admin@test.com', hashedPassword, 'Admin']
            );

            console.log('Default admin user created');

        } else {
            console.log('Default admin user already exists');
        }

    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

export {
    initializeDatabase,
    getToken
}