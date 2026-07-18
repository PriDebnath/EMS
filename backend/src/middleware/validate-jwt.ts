import jwt from "jsonwebtoken"
import { Request, Response, NextFunction } from "express"
import {  EmployeeDetail, employeeSchema } from "../module/employe/schema"
import { JWT_KEY } from "../utils/jwt"

export const validateJwt =async (req: Request, res: Response, nextFunction:NextFunction)=>{
    try {
        const fullValue =req.headers.authorization // Bearer pri
        const token = fullValue?.replace("Bearer ", "")
        const decoded =  jwt.verify(token!, JWT_KEY)
        const user  = await  employeeSchema.parseAsync(decoded)
        req.user = user  as EmployeeDetail
        nextFunction()
    } catch (error) {        
        res.status(401).json({error: "No token"})
    }
}