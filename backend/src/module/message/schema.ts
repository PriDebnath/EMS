import z from "zod";
import { messagesTable } from "./model";


export type Message = typeof messagesTable.$inferSelect

export const createMessageShema = z.object({
    receiverId: z.number(),
    senderId: z.number(),
    text: z.string(),
}) satisfies z.ZodType<typeof messagesTable.$inferInsert>



export const getMessageSchema = createMessageShema.omit({
    text: true
})

export type GetMessage = z.infer<typeof getMessageSchema>