import { table } from "../../database/model";
import { and, count, eq, isNotNull, isNull, sql } from "drizzle-orm";
import { db } from "../../database/connection";

export async function getOrganizationTree() {
  const employees =
    await db.query.employees.findMany({
      where: isNull(
        table.employees.deletedAt
      ),
    });

  const map = new Map<
    number,
    any
  >();

  for (const employee of employees) {
    map.set(employee.id, {
      ...employee,
      children: [],
    });
  }

  const roots: any[] = [];

  for (const employee of employees) {
    const node = map.get(employee.id);

    if (
      employee.managerId &&
      map.has(employee.managerId)
    ) {
      map
        .get(employee.managerId)
        .children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}