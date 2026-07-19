import bcryptjs from "bcryptjs";
import { CreateEmployee } from "./schema";
import { table } from "../../database/model";
import { and, count, eq, isNotNull, isNull, sql } from "drizzle-orm";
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

export const getEmployees = async () => {
  return db
    .select({
      id: table.employees.id,
      employeeId: table.employees.employeeId,
      name: table.employees.name,
      email: table.employees.email,
      phone: table.employees.phone,
      department: table.employees.department,
      designation: table.employees.designation,
      salary: table.employees.salary,
      joiningDate: table.employees.joiningDate,
      status: table.employees.status,
      role: table.employees.role,
      managerId: table.employees.managerId,
      profileImage: table.employees.profileImage,
      createdAt: table.employees.createdAt,
      updatedAt: table.employees.updatedAt,
    })
    .from(table.employees)
    .where(isNull(table.employees.deletedAt));
};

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