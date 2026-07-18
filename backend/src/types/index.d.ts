import { EmployeeDetail } from "../module/employe/schema"


declare global {
  namespace Express {
    interface Request {
      user?: EmployeeDetail
    }
  }
}