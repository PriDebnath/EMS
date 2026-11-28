import { Request , Response} from "express"
import { errorHandler } from "../../utils/error-handler"
import { createLeaveSchema } from "./schema"
import { createLeave , getAllLeave} from "./service"


export const createLeaveController = async (req: Request, res:Response)=>{
    try {
        let userId = req.user?.id
        if (!userId) {
            res.status(401).json({message: 'User not found'})
            return
        }
        let validatedData = await createLeaveSchema.parseAsync(req.body)
        let leave =await  createLeave(validatedData, userId)
        res.status(201).json(leave)
    } catch (error) {
        errorHandler({response: res, error})
    }
}

export const getAllLeaveController = async (req: Request, res:Response)=>{
    try {
        let userId = req.user?.id
        if (!userId) {
            res.status(401).json({message: 'User not found'})
            return
        }
        let leave = await  getAllLeave(userId)
        res.status(201).json(leave)
    } catch (error) {
        errorHandler({response: res, error})
    }
}