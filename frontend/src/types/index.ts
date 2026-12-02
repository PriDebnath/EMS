export const roles = [
     "SUPER_ADMIN" , 
     "ORGANIZATION_ADMIN" , 
     "HR_MANAGER", 
     "EMPLOYEE",
    ] as const

export type Role = (typeof roles)[number];

export const status = [ "ACTIVE" , "INACTIVE"] as const

export type STATUS = (typeof status)[number];

export type Employee = {
    id: number;
    // employeeId: string;
    name: string;
    email: string;
    password: string;
    active: boolean;
    phone: string | null;
    organizationId?: number | undefined | null;
    department: string | null;
    designation: string | null;
    salary: number | null;
    joiningDate: Date | null;
    status: STATUS;
    role: Role;
    managerId?: number | null| undefined;
    profileImage?: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}

export type User  = Employee

export type UpdateEmployee =Partial<Employee>