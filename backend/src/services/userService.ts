import { db } from "../config/db";
import bcrypt from 'bcryptjs'
import { User } from "../model/interfaces";
import { getToken } from "../utils/utils";

export class UserService{
    async login(username:string,password:string){
        try {
            let result;
            const [user]= await db.query<User[]>(`
                SELECT * FROM users WHERE name = ?
                `,
            [username])
            console.log('user found',user);
            
            if(user.length!==0){
                console.log('logged user:',user[0]);
                
                const isMatch= await bcrypt.compare(password, user[0].password)
                if(isMatch){
                    const token = await getToken(user[0])
                    console.log('token:',token);
                    result={success:true,message:'Login success',token} 
                }else{
                    result = {success:false,message:'Invalid credentials'}
                }
            }else{
                result= {success:false,message:'User not found'}
            }
            console.log('login result in userSrvice:',result);
            
            return result
        } catch (error) {
            return {success:false,message:'Something went wrong'}
        }
    }
}