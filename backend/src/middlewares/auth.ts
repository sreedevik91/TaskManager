import { NextFunction, Request, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken'

interface CustomRequest extends Request{
    user?:string | JwtPayload
}

const authenticateToken = async (req:CustomRequest, res:Response, next:NextFunction) => {

    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    const token = authHeader?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'Access token required'
        });
    }

    try {

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
        );

        // Attach decoded user information to request
        req.user = decoded;

        next();

    } catch (error) {

        return res.status(403).json({
            message: 'Invalid or expired token'
        });

    }
};

export {authenticateToken}
