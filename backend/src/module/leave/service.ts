
import { eq, inArray, sql } from "drizzle-orm"
import { db } from "../../database/connection"
import { leaveStatusTable, leaveStatusType, leaveTable } from "./model"
import { createLeaveSchema, getAllLeaveQuerySchema, selectLeaveSchema } from "./schema"
import { userTable } from "../user/model"
import { getUser } from "../user/service"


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


const getAllLeaveQuery = {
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
}

export const getAllLeave = async (
    params: ReturnType<typeof getAllLeaveQuerySchema.parse>
) => {
    let { createdBy, page, limit } = params
    if (!createdBy) {
        throw new Error("user id required")
    }
    const data = await db
        .select(getAllLeaveQuery)
        .from(leaveTable)
        .innerJoin(userTable, eq(userTable.id, leaveTable.createdBy))
        .leftJoin(
            leaveStatusTable,
            eq(leaveStatusTable.leaveId, leaveTable.id)
        )
        .where(
            eq(leaveTable.createdBy, createdBy)
        )
        .groupBy(
            leaveTable.id,
            userTable.id,
        ).limit(limit ?? 10)

    const [{ count }] = await db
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
            page,
            limit,
            total: Number(count),
            totalPages: Math.ceil(
                Number(count) / Number(limit ?? 0)
            ),
        }
    }
}

export const getAllMyEmployeeLeave = async (
    params: ReturnType<typeof getAllLeaveQuerySchema.parse>
) => {
    let { managedBy, page, limit } = params
    if (!managedBy) {
        throw new Error("manager id required")
    }
    let { data: users } = await getUser({
        managerId: managedBy,
        page: 1,
        limit: 100,
        order: 'asc',
        sortBy: 'joiningDate'
    })
    let userIds = users?.map((u) => u.id)
    const data = await db
        .select(getAllLeaveQuery)
        .from(leaveTable)
        .innerJoin(userTable, eq(userTable.id, leaveTable.createdBy))
        .leftJoin(
            leaveStatusTable,
            eq(leaveStatusTable.leaveId, leaveTable.id)
        )
        .where(
            inArray(leaveTable.createdBy, userIds)
        )
        .groupBy(
            leaveTable.id,
            userTable.id,
        ).limit(limit ?? 10)

    const [{ count }] = await db
        .select({
            count: sql<number>`count(*)`,
        })
        .from(
            leaveTable
        )
        .leftJoin(leaveStatusTable, eq(leaveStatusTable.leaveId, leaveTable.id))
        .where(
            inArray(leaveTable.createdBy, userIds)
        )

    return {
        data,
        pagination: {
            page,
            limit,
            total: Number(count),
            totalPages: Math.ceil(
                Number(count) / Number(limit ?? 0)
            ),
        }
    }
}

export const changeLeaveStatus = async (params: {
    leaveId: number;
    type: typeof leaveStatusType[number] ;
    createdBy: number
}
) => {
    let { leaveId, createdBy, type} = params
    return await db.transaction(async (tx) => {
        let ls = await tx.insert(
            leaveStatusTable
        )
            .values({
                leaveId,
                createdBy,
                type ,
            })
            return ls
    })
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
            .where(eq(leaveTable.id, validatedData.id!))
            .returning()
        let ls = await tx.insert(
            leaveStatusTable
        )
            .values({
                leaveId: l.id,
                createdBy,
                type: 'Revised',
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