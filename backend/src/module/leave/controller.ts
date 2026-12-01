import { Request, Response } from "express"
import { errorHandler } from "../../utils/error-handler"
import { createLeaveSchema, getAllLeaveQuerySchema, updateLeaveSchema } from "./schema"
import { changeLeaveStatus, createLeave, deleteLeave, getAllLeave, getAllMyEmployeeLeave, updateLeave } from "./service"

export const createLeaveController = async (req: Request, res: Response) => {
    try {
        let userId = req.user?.id
        if (!userId) {
            res.status(401).json({ message: 'User not found' })
            return
        }
        let validatedData = await createLeaveSchema.parseAsync(req.body)
        let leave = await createLeave(validatedData, userId)
        res.status(201).json(leave)
    } catch (error) {
        errorHandler({ response: res, error })
    }
}

export const changeLeaveStatusController = async (req: Request, res: Response) => {
    try {
        let userId = req.user?.id
        if (!userId) {
            res.status(401).json({ message: 'User not found' })
            return
        }
        let leaveId = req.params?.id as string
        if (!leaveId) {
            res.status(404).json({ message: 'leave id not found' })
            return
        }
        let leave = await changeLeaveStatus({
            leaveId: parseInt(leaveId),
            type: req.body?.type,
            createdBy: userId
        })
        res.status(201).json(leave)
    } catch (error) {
        errorHandler({ response: res, error })
    }
}

export const getAllLeaveController = async (req: Request, res: Response) => {
    try {
        let query = await getAllLeaveQuerySchema.parseAsync(req.query)
        let { createdBy, managedBy } = query
        let leave;
        if (createdBy) {
            leave = await getAllLeave(query)
        } else {
            leave = await getAllMyEmployeeLeave(query)
        }
        res.status(200).json(leave)
    } catch (error) {
        errorHandler({ response: res, error })
    }
}

export const deleteLeaveController = async (req: Request, res: Response) => {
    try {
        let leaveId = req.params?.id as string
        if (!leaveId) {
            res.status(404).json({ message: 'leave id not found' })
            return
        }
        let leave = await deleteLeave(parseInt(leaveId))
        res.status(200).json(leave)
    } catch (error) {
        errorHandler({ response: res, error })
    }
}



export const updateLeaveController = async (req: Request, res: Response) => {
    try {
        let leaveId = req.params?.id as string
        if (!leaveId) {
            res.status(404).json({ message: 'leave id not found' })
            return
        }
        let userId = req.user?.id
        if (!userId) {
            res.status(401).json({ message: 'User not found' })
            return
        }
        let validatedData = await updateLeaveSchema.parseAsync({
            ...req.body,
            id: parseInt(leaveId),
        })
        let leave = await updateLeave(
            {
                ...validatedData,
            },
            userId
        )
        res.status(200).json(leave)
    } catch (error) {
        errorHandler({ response: res, error })
    }
}



