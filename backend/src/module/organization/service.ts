import { table } from "../../database/model";
import { and, count, eq, isNotNull, isNull, sql } from "drizzle-orm";
import { db } from "../../database/connection";
import { organizationInsertSchema } from './schema'
import { getUserById } from "../user/service";

export async function getOrganizationTree(userId: number) {
  const user = await getUserById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  if (!user?.organizationId) {
    throw new Error("User with organization not found");
  }
    const map = new Map<  number,    any  >();

  const users =   await db.select()
  .from( table.userTable)
  .where(
    and(
      eq(table.userTable.organizationId, user.organizationId),
      isNull(
        table.userTable.deletedAt
      ),
    )
  )

  for (const u of users) {
    map.set(u.id, {
      ...u,
      children: [],
    });
  }

  const roots: any[] = [];

  for (const u of users) {
    const node = map.get(u.id);

    if (
      u.managerId &&
      map.has(u.managerId)
    ) {
      map
        .get(u.managerId)
        .children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

export async function createOrganization(params:ReturnType <typeof organizationInsertSchema.parse>) {
  let o = await db.insert(table.organizationTable)
  .values(
    {
      ...params
    }
  )
  .returning()
return o

}