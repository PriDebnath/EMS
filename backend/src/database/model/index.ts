
import {
  userTable,
  userRoleEnum,
  userStatusEnum,
} from "../../module/user/model";

import {
  organizationTable,
  organizationStatusEnum,
} from "../../module/organization/model";

import {
  leaveStatusTable,
  leaveStatusTypeEnum,

  leaveTable,
leaveTypeEnum,
} from "../../module/leave/model"

export const table = {
  userTable,  

  leaveTable,
leaveStatusTable,

  organizationTable,

} as const;

export type Table = typeof table;

export {
  userTable,
  userRoleEnum,
  userStatusEnum,

  leaveTable,
  leaveTypeEnum,
  leaveStatusTable,
  leaveStatusTypeEnum,

  organizationTable,
  organizationStatusEnum,
};// drizzle look at it to maintain migration