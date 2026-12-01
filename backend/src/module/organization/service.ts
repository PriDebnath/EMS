import { organizationTable, table } from "../../database/model";
import { and, count, eq, ilike, isNotNull, isNull, or, sql } from "drizzle-orm";
import { db } from "../../database/connection";
import { getAllOrganizationQuerySchema, organizationInsertSchema, organizationSelectSchema, organizationUpdateSchema } from './schema'
import { getUserById } from "../user/service";

// export async function getOrganizationTree(userId: number) {
//   const user = await getUserById(userId);
//   if (!user) {
//     throw new Error("User not found");
//   }
//   if (!user?.organizationId) {
//     throw new Error("User with organization not found");
//   }
//     const map = new Map<  number,    any  >();

//   const users =   await db.select()
//   .from( table.userTable)
//   .where(
//     and(
//       eq(table.userTable.organizationId, user.organizationId),
//       isNull(
//         table.userTable.deletedAt
//       ),
//     )
//   )

//   for (const u of users) {
//     map.set(u.id, {
//       ...u,
//       children: [],
//     });
//   }

//   const roots: any[] = [];

//   for (const u of users) {
//     const node = map.get(u.id);

//     if (
//       u.managerId &&
//       map.has(u.managerId)
//     ) {
//       map
//         .get(u.managerId)
//         .children.push(node);
//     } else if (node.ro){

//     }else {
//       roots.push(node);
//     }
//   }

//   return roots;
// }

export async function getOrganizationTree(userId: number) {
  const user = await getUserById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (!user.organizationId) {
    throw new Error("User with organization not found");
  }

  const users = await db
    .select()
    .from(table.userTable)
    .where(
      and(
        eq(table.userTable.organizationId, user.organizationId),
        isNull(table.userTable.deletedAt)
      )
    );

  const map = new Map<number, any>();

  for (const u of users) {
    map.set(u.id, {
      ...u,
      children: [],
    });
  }

  const roots: any[] = [];

  // Find organization admins
  const organizationAdmins = users.filter(
    (u) => u.role === "ORGANIZATION_ADMIN"
  );

  for (const u of users) {
    const node = map.get(u.id);

    // Organization admin is the root
    if (u.role === "ORGANIZATION_ADMIN") {
      roots.push(node);
      continue;
    }

    // Attach users to their manager if manager exists
    if (u.managerId && map.has(u.managerId)) {
      map.get(u.managerId).children.push(node);
      continue;
    }

    // Users without a manager go under organization admin
    if (u.role !== "SUPER_ADMIN") {
      for (const admin of organizationAdmins) {
        map.get(admin.id).children.push(node);
      }
    }
  }

  return roots;
}

export async function createOrganization(
  params: ReturnType<typeof organizationInsertSchema.parse>
) {
  let o = await db
    .insert(table.organizationTable)
    .values(
      {
        ...params
      }
    )
    .returning()
  return o

}

export async function updateOrganization(
  params: ReturnType<typeof organizationUpdateSchema.parse>) {
  let o = await db
    .update(table.organizationTable)
    .set(
      {
        ...params
      }
    )
    .where(
      eq(table.organizationTable.id, params.id)
    )
    .returning()
  return o
}

export async function getOrganization(
  id: number
) {
  let [o] = await db
    .select()
    .from(table.organizationTable)
    .where(
      eq(table.organizationTable.id, id)
    )
  return o
}

export async function getAllOrganization({
  page,
  limit,
  search,
}: ReturnType<typeof getAllOrganizationQuerySchema.parse>) {
  const where = [
    isNull(table.organizationTable.deletedAt),
  ];

  if (search) {
    where.push(
      or(
        ilike(
          table.organizationTable.name,
          `%${search}%`
        ),
        ilike(
          table.organizationTable.description,
          `%${search}%`
        )
      )!
    );
  }

  // if (status) {
  //   where.push(
  //     eq(
  //       table.organizationTable.status,
  //       status
  //     )
  //   );
  // }

  const data = await db
    .select()
    .from(table.organizationTable)
    .where(and(...where))
    .limit(limit)
    .offset((page - 1) * limit);

  const [{ count }] = await db
    .select({
      count: sql<number>`count(*)`,
    })
    .from(table.organizationTable)
    .where(and(...where));

  return {
    data,
    pagination: {
      page,
      limit,
      total: Number(count),
      totalPages: Math.ceil(
        Number(count) / limit
      ),
    },
  };
}


export async function getOrganizationStats(
  //   {

  // }
) {

  let array = await db.select(
    {
      status: organizationTable.status,
      count: count(),
    }
  ).from(organizationTable)
    .groupBy(
      organizationTable.id,
      organizationTable.status,
    )

  let obj = {
    "ACTIVE": 0,
    "INACTIVE": 0,
    "REVIEW": 0,
    "BLOCKED": 0,
  };
  for (const element of array) {
    let { status, count } = element
    if (status) {
      obj[status] = obj[status] + count
    }
  }
  return obj
}