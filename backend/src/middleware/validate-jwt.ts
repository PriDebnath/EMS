import jwt from "jsonwebtoken"
import { Request, Response, NextFunction } from "express"
import {  UserDetail, userRequestSchema } from "../module/user/schema"
import { JWT_KEY } from "../utils/jwt"

export const validateJwt =async (req: Request, res: Response, nextFunction:NextFunction)=>{
    // console.log(req.url,req.route);
    
    try {
        const fullValue =req.headers.authorization // Bearer pri
        // console.log({fullValue});
        
        const token = fullValue?.replace("Bearer ", "")    
        // console.log({token});

        const decoded =  jwt.verify(token!, JWT_KEY)
        // console.log({decoded});

        const user  = await  userRequestSchema.parseAsync(decoded)
        // console.log({user});

        req.user = user  as UserDetail
        nextFunction()
    } catch (error) {        
        console.log(error);
                
        res.status(401).json({error: "No token: "+ req.ip+"-> " + req.url})
    }
}