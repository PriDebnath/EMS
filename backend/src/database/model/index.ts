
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
import { messagesTable } from "../../module/message/model";

export const table = {
  userTable,  

  leaveTable,
leaveStatusTable,

  organizationTable,

  messagesTable,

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

  messagesTable,
};// drizzle look at it to maintain migration