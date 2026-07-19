import bcryptjs from "bcryptjs";
import { CreateEmployee, GetEmployeesSchema } from "./schema";
import { table } from "../../database/model";
import { and, asc, count, desc, eq, ilike, isNotNull, isNull, or, sql } from "drizzle-orm";
import { db } from "../../database/connection";

export const createEmployee = async (param: CreateEmployee) => {
  const hashedPassword = await bcryptjs.hash(param.password, 8);

  const [newEmployee] = await db
    .insert(table.employees)
    .values({
      ...param,
      password: hashedPassword,
    })
    .returning();

  const { password, ...employee } = newEmployee;

  return employee;
};

export const getEmployeeByEmail = async (email: string) => {
  const [employee] = await db
    .select()
    .from(table.employees)
    .where(eq(table.employees.email, email));

  return employee;
};

export const getEmployeeById = async (id: number) => {
  const [employee] = await db
    .select()
    .from(table.employees)
    .where(
      and(
        eq(table.employees.id, id),
        isNull(table.employees.deletedAt)
      )
    );

  return employee;
};

export async function getEmployees({
  page,
  limit,
  search,
  department,
  role,
  status,
  sortBy,
  order,
}: GetEmployeesSchema) {
  const where = [
    isNull(table.employees.deletedAt),
  ];

  if (search) {
    where.push(
      or(
        ilike(
          table.employees.name,
          `%${search}%`
        ),
        ilike(
          table.employees.email,
          `%${search}%`
        )
      )!
    );
  }

  if (department) {
    where.push(
      ilike(table.employees.department, `%${department}%`)
    );
  }

  if (role) {
    where.push(
  sql`${table.employees.role}::text ILIKE ${`%${role}%`}`
    );
  }

  if (status) {
    where.push(
      eq(
        table.employees.status,
        status
      )
    );
  }

  const orderColumn =
    sortBy === "joiningDate"
      ? table.employees.joiningDate
      : table.employees.name;

  const data = await db
    .select()
    .from(table.employees)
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
    .from(table.employees)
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

export const updateEmployee = async (
  id: number,
  data: Partial<CreateEmployee>
) => {
  if (data.password) {
    data.password = await bcryptjs.hash(data.password, 8);
  }

  const [employee] = await db
    .update(table.employees)
    .set(data)
    .where(
      and(
        eq(table.employees.id, id),
        isNull(table.employees.deletedAt)
      )
    )
    .returning();

  if (!employee) return null;

  const { password, ...result } = employee;
  return result;
};

export const deleteEmployee = async (id: number) => {
  const [employee] = await db
    .update(table.employees)
    .set({
      deletedAt: new Date(),
    })
    .where(
      and(
        eq(table.employees.id, id),
        isNull(table.employees.deletedAt)
      )
    )
    .returning();

  return employee;
};


export async function getDashboardStats() {
  const [
    totalEmployees,
    activeEmployees,
    inactiveEmployees,
    departments,
  ] = await Promise.all([
    db.select({ count: count() }).from(table.employees),

    db
      .select({ count: count() })
      .from(table.employees)
      .where(eq(table.employees.status, "ACTIVE")),

    db
      .select({ count: count() })
      .from(table.employees)
      .where(eq(table.employees.status, "INACTIVE")),

    db
      .select({
        count: sql<number>`COUNT(DISTINCT ${table.employees.department})`,
      })
      .from(table.employees)
      .where(isNotNull(table.employees.department))
  ]);

  return {
    totalEmployees: totalEmployees[0].count,
    activeEmployees: activeEmployees[0].count,
    inactiveEmployees: inactiveEmployees[0].count,
    departmentCount: departments[0].count,
  };
}


export async function getOrganizationTree() {
  const employees =
    await db.query.employees.findMany({
      where: isNull(
        table.employees.deletedAt
      ),
    });

  const map = new Map<
    number,
    any
  >();

  for (const employee of employees) {
    map.set(employee.id, {
      ...employee,
      children: [],
    });
  }

  const roots: any[] = [];

  for (const employee of employees) {
    const node = map.get(employee.id);

    if (
      employee.managerId &&
      map.has(employee.managerId)
    ) {
      map
        .get(employee.managerId)
        .children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}