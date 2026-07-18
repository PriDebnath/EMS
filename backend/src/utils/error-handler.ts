import z, { ZodError } from "zod"
import { Response } from "express"

export const errorHandler = (param: {
    error: any,
    response: Response,
}) => {
    const { error, response } = param

    console.error("🟥 Sending error response...", error)

    // Zod validation
    if (error instanceof ZodError) {
        return response.status(400).json({
            message: z.prettifyError(error)
        })
    }

    // Mongoose CastError (INVALID ObjectId)
    if (error?.name === "CastError") {
        return response.status(400).json({
            message: `Invalid ${error.path}: ${error.value}`
        })
    }

    // Mongoose validation errors
    if (error.errors) {
        return response.status(400).json({
            errors: error.errors
        })
    }

    // ================================
    // Drizzle / PostgreSQL Errors
    // ================================
    if (error?.cause?.code) {
        switch (error.cause.code) {
            // Unique constraint violation
            case "23505": {
                const detail = error.cause.detail ?? ""

                const match = detail.match(/\("(.+)"\)=\((.+)\)/)

                return response.status(409).json({
                    message: match
                        ? `${match[1]} '${match[2]}' already exists.`
                        : detail || "Duplicate value already exists."
                })
            }

            // Foreign key violation
            case "23503":
                return response.status(400).json({
                    message: error.cause.detail || "Referenced record does not exist."
                })

            // Not null violation
            case "23502":
                return response.status(400).json({
                    message: `${error.cause.column} is required.`
                })

            // Check constraint
            case "23514":
                return response.status(400).json({
                    message: error.cause.detail || "Check constraint failed."
                })

            // Invalid UUID / integer / enum etc.
            case "22P02":
                return response.status(400).json({
                    message: "Invalid input."
                })
        }
    }

    return response.status(500).json({
        message: "Server error"
    })
}