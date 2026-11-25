import bcryptjs from "bcryptjs";
import { CreateUser, GetUserSchema } from "./schema";
import { table } from "../../database/model";
import { and, asc, count, desc, eq, ilike, isNotNull, isNull, or, sql } from "drizzle-orm";
import { db } from "../../database/connection";

export const createUser = async (param: CreateUser) => {
  const hashedPassword = await bcryptjs.hash(param.password, 8);

  const [newUser] = await db
    .insert(table.userTable)
    .values({
      ...param,
      password: hashedPassword,
    })
    .returning();

  const { password, ...user } = newUser;

  return user;
};

export const getUserByEmail = async (email: string) => {
  const [user] = await db
    .select()
    .from(table.userTable)
    .where(eq(table.userTable.email, email));

  return user;
};

export const getUserById = async (id: number) => {
  const [user] = await db
    .select()
    .from(table.userTable)
    .where(
      and(
        eq(table.userTable.id, id),
        isNull(table.userTable.deletedAt)
      )
    );

  return user;
};

export async function getUser({
  page,
  limit,
  search,
  department,
  role,
  status,
  sortBy,
  order,
}: GetUserSchema) {
  const where = [
    isNull(table.userTable.deletedAt),
  ];

  if (search) {
    where.push(
      or(
        ilike(
          table.userTable.name,
          `%${search}%`
        ),
        ilike(
          table.userTable.email,
          `%${search}%`
        )
      )!
    );
  }

  if (department) {
    where.push(
      ilike(table.userTable.department, `%${department}%`)
    );
  }

  if (role) {
    where.push(
  sql`${table.userTable.role}::text ILIKE ${`%${role}%`}`
    );
  }

  if (status) {
    where.push(
      eq(
        table.userTable.status,
        status
      )
    );
  }

  const orderColumn =
    sortBy === "joiningDate"
      ? table.userTable.joiningDate
      : table.userTable.name;

  const data = await db
    .select()
    .from(table.userTable)
    .where(and(...where))
    .orderBy(
      order === "asc"
        ? asc(orderColumn)
        : desc(orderColumn)
    )
    .limit(limit)
    .offset((page - 1) * limit);

  const [{ count }] = await db
    .select({
      count: sql<number>`count(*)`,
    })
    .from(table.userTable)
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

export const updateUser = async (
  id: number,
  data: Partial<CreateUser>
) => {
  if (data.password) {
    data.password = await bcryptjs.hash(data.password, 8);
  }

  const [user] = await db
    .update(table.userTable)
    .set(data)
    .where(
      and(
        eq(table.userTable.id, id),
        isNull(table.userTable.deletedAt)
      )
    )
    .returning();

  if (!user) return null;

  const { password, ...result } = user;
  return result;
};

export const deleteUser = async (id: number) => {
  const [user] = await db
    .update(table.userTable)
    .set({
      deletedAt: new Date(),
    })
    .where(
      and(
        eq(table.userTable.id, id),
        isNull(table.userTable.deletedAt)
      )
    )
    .returning();

  return user;
};


export async function getDashboardStats() {
  const [
    totalUser,
    activeUser,
    inactiveUser,
    departments,
  ] = await Promise.all([
    db.select({ count: count() }).from(table.userTable),

    db
      .select({ count: count() })
      .from(table.userTable)
      .where(eq(table.userTable.status, "ACTIVE")),

    db
      .select({ count: count() })
      .from(table.userTable)
      .where(eq(table.userTable.status, "INACTIVE")),

    db
      .select({
        count: sql<number>`COUNT(DISTINCT ${table.userTable.department})`,
      })
      .from(table.userTable)
      .where(isNotNull(table.userTable.department))
  ]);

  return {
    totalUser: totalUser[0].count,
    activeUser: activeUser[0].count,
    inactiveUser: inactiveUser[0].count,
    departmentCount: departments[0].count,
  };
}


export async function getOrganizationTree() {
  const users =
    await db.query.userTable.findMany({
      where: isNull(
        table.userTable.deletedAt
      ),
    });

  const map = new Map<
    number,
    any
  >();

  for (const user of users) {
    map.set(user.id, {
      ...user,
      children: [],
    });
  }

  const roots: any[] = [];

  for (const user of users) {
    const node = map.get(user.id);

    if (
      user.managerId &&
      map.has(user.managerId)
    ) {
      map
        .get(user.managerId)
        .children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}