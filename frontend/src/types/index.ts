export const roles = [ "SUPER_ADMIN" , "HR_MANAGER", "EMPLOYEE"] as const

export type Role = (typeof roles)[number];

export type Employee = {
    id: number;
    employeeId: string;
    name: string;
    email: string;
    password: string;
    phone: string | null;
    department: string | null;
    designation: string | null;
    salary: number | null;
    joiningDate: Date | null;
    status: "ACTIVE" | "INACTIVE";
    role: Role;
    managerId: number | null;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}

export type UpdateEmployee =Partial<Employee>