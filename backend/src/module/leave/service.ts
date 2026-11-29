
import { eq, sql } from "drizzle-orm"
import { db } from "../../database/connection"
import { leaveStatusTable, leaveTable } from "./model"
import { createLeaveSchema, selectLeaveSchema } from "./schema"
import { userTable } from "../user/model"


export const createLeave = async (
    validatedData: ReturnType<typeof createLeaveSchema.parse>,
    // validatedData: ReturnType<typeof selectLeaveSchema.parse>,
    createdBy: number
) => {
    return await db.transaction(async (tx) => {
        let [l] = await tx.insert(
            leaveTable
        )
            .values({
                ...validatedData,
                createdBy,
            })
            .returning()
        let ls = await tx.insert(
            leaveStatusTable
        )
            .values({
                leaveId: l.id,
                createdBy,
                type: 'Pending',
            })
        return l
    })
}

export const getAllLeave = async (
    createdBy: number
) => {
    console.log({ createdBy });
    const data = await db
        .select({
            leave: leaveTable,
            user: {
                id: userTable.id,
                name: userTable.name,
                email: userTable.email,
            },
            leaveStatus: sql`
      COALESCE(
        json_agg(
          json_build_object(
            'id', ${leaveStatusTable.id},
            'type', ${leaveStatusTable.type},
            'createdAt', ${leaveStatusTable.createdAt},
            'createdBy', ${leaveStatusTable.createdBy}
          )
          ORDER BY ${leaveStatusTable.id}
        ) FILTER (
          WHERE ${leaveStatusTable.id} IS NOT NULL
        ),
        '[]'::json
      )
    `,
        })
        .from(leaveTable)
        .innerJoin(userTable, eq(userTable.id, leaveTable.createdBy))
        .leftJoin(
            leaveStatusTable,
            eq(leaveStatusTable.leaveId, leaveTable.id)
        )
        .where(eq(leaveTable.createdBy, createdBy))
        .groupBy(
            leaveTable.id,
            userTable.id,
        );

    const [{count}] = await db
        .select({
            count: sql<number>`count(*)`,
        })
        .from(
            leaveTable
        )
        .leftJoin(leaveStatusTable, eq(leaveStatusTable.leaveId, leaveTable.id))
        .where(
            eq(
                leaveTable.createdBy, createdBy
            )
        )

    return {
        data,
        pagination: {
            page: 1,
            limit: 10,
            total: Number(count),
            totalPages: Math.ceil(
                Number(count) / 10
            ),
        }
    }
}

export const updateLeave = async (
    validatedData: ReturnType<typeof createLeaveSchema.parse>,
    // validatedData: ReturnType<typeof selectLeaveSchema.parse>,
    createdBy: number
) => {
    return await db.transaction(async (tx) => {
        let [l] = await tx.update(
            leaveTable
        )
            .set({
                ...validatedData,
                createdBy,
            })
            .where(eq(leaveTable.id,validatedData.id!))
            .returning()
        let ls = await tx.insert(
            leaveStatusTable
        )
            .values({
                leaveId: l.id,
                createdBy,
                type:  'Revised',
            })
        return l
    })
}

export const deleteLeave = async (
    leaveId: number
) => {
    return await db.transaction(async (tx) => {
        await tx.delete(leaveTable)
            .where(eq(
                leaveTable.id, leaveId
            ))

        await tx.delete(leaveStatusTable)
            .where(eq(
                leaveStatusTable.leaveId, leaveId
            ))
            return {
                success: true
            }
    })
}