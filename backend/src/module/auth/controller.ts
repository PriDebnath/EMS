
import jwt from "jsonwebtoken"
import bcryptjs from "bcryptjs"
import { JWT_KEY } from "../../utils/jwt"
import { Request, Response } from "express"
import { errorHandler } from "../../utils/error-handler"
import { createUserSchema, userSignInSchema } from "../user/schema"
import { createUser, getUserByEmail } from "../user/service"

export const signUpController = async (req: Request, res: Response) => {
    try {
        const data = await createUserSchema.parseAsync(req.body)
        const existingUser = await getUserByEmail(data.email)
        if (existingUser) {
            res.status(400).send({ message: "User already exists" })
        }
        const newUser = await createUser(data)
        res.status(201).json(newUser)
    } catch (error) {
        errorHandler({ response: res, error })
    }
}

export const signInController = async (req: Request, res: Response) => {
    const errorMessage = "Invalid creds"
    try {
        const data = await userSignInSchema.parseAsync(req.body)
        const existingUser = await getUserByEmail(data.email)
        if (existingUser) {
            const passwordMatched = await bcryptjs.compare(data.password, existingUser.password)
            if (passwordMatched) {
                const { password, ...user } = existingUser
                const token = jwt.sign({
                    ...user,
                    organization: 'bacj'
                }, JWT_KEY, {
                    expiresIn: 7 * 24 * 60 * 60 // seconds
                })
                res.status(200).json({ token })
            } else {
                res.status(400).send({ message: errorMessage })
            }
        } else {
            res.status(400).send({ message: errorMessage })
        }
    } catch (error) {
        errorHandler({ response: res, error })
    }
}