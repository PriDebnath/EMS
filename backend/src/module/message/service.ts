import { GetMessage } from "./schema";
import { table } from "../../database/model";
import { and, eq, or, asc } from "drizzle-orm";
import { db } from "../../database/connection";

export const  getMessages = async (param: GetMessage) =>{
    const {senderId, receiverId} = param
    const messages = await db
      .select()
      .from(table.messagesTable)
      .where(
        and(
          or(
            and(
              eq(table.messagesTable.senderId, senderId),
              eq(table.messagesTable.receiverId, receiverId),
            ),
            and(
              eq(table.messagesTable.senderId, receiverId),
              eq(table.messagesTable.receiverId, senderId),
            ),
          ),
          eq(table.messagesTable.isDeleted, false),
        ),
      )
      .orderBy(asc(table.messagesTable.createdAt));

    return messages
}