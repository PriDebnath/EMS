

import { employees } from "../../module/employe/model";

export const table = {
    employees,
} as const

export type Table = typeof table

export { 
    employees ,
// 
}  // drizzle look at it to maintain migration