import mysqp from 'mysql2/promise'
import envConfig from './dotenv'
import { initializeDatabase } from '../utils/utils';

envConfig;
const db= mysqp.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASS,
    database:process.env.DB_NAME,
    connectionLimit:10,
    waitForConnections:true,
    queueLimit:0
})

const dbConnection= async ()=>{
    try {
        const connection = await db.getConnection()
        await initializeDatabase()
        // console.log('Database conncted successfuly');
        connection.release()
    } catch (error) {
        console.log('Failed to connect database',error)
    }
}

export {db,dbConnection}