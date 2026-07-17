import bcryptjs from "bcryptjs";
import { eq, isNull } from "drizzle-orm";
import { CreateEmployee } from "./schema";
import { table } from "../../database/model";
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
    .where(eq(table.employees.id, id));

  return employee;
};

export const getEmployeeByEmployeeId = async (employeeId: string) => {
  const [employee] = await db
    .select()
    .from(table.employees)
    .where(eq(table.employees.employeeId, employeeId));

  return employee;
};

export const getEmployees = async () => {
  return await db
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