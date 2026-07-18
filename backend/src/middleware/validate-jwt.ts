import jwt from "jsonwebtoken"
import { Request, Response, NextFunction } from "express"
import {  EmployeeDetail, employeeRequestSchema } from "../module/employe/schema"
import { JWT_KEY } from "../utils/jwt"

export const validateJwt =async (req: Request, res: Response, nextFunction:NextFunction)=>{
    try {
        const fullValue =req.headers.authorization // Bearer pri
        const token = fullValue?.replace("Bearer ", "")
        console.log({token});
        
        const decoded =  jwt.verify(token!, JWT_KEY)
        console.log({decoded});

        const user  = await  employeeRequestSchema.parseAsync(decoded)
        console.log({user});

        req.user = user  as EmployeeDetail
        nextFunction()
    } catch (error) {
        console.log(error);
                
        res.status(401).json({error: "No token"})
    }
}