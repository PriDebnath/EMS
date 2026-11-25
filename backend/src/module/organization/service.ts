import { table } from "../../database/model";
import { and, count, eq, isNotNull, isNull, sql } from "drizzle-orm";
import { db } from "../../database/connection";

export async function getOrganizationTree() {
  const users =
    await db.query.userTable.findMany({
      where: isNull(
        table.userTable.deletedAt
      ),
    });

  const map = new Map<
    number,
    any
  >();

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