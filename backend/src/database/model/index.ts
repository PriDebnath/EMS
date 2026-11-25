
import {
  userTable,
  userRoleEnum,
  userStatusEnum,
} from "../../module/user/model";

import {
  organizationTable,
  organizationStatusEnum,
} from "../../module/organization/model";

export const table = {
  userTable,
  organizationTable,
} as const;

export type Table = typeof table;

export {
  userTable,
  userRoleEnum,
  userStatusEnum,

  organizationTable,
  organizationStatusEnum,
};// drizzle look at it to maintain migration