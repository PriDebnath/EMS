
import {
  employees,
  employeeRoleEnum,
  employeeStatusEnum,
} from "../../module/employe/model";

export const table = {
  employees,
} as const;

export type Table = typeof table;

export {
  employees,
  employeeRoleEnum,
  employeeStatusEnum,
};// drizzle look at it to maintain migration