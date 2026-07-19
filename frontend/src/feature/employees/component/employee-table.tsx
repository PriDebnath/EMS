import * as React from "react";
import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";

interface Props<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  loading?: boolean;
}

export function EmployeeTable<TData, TValue>({
  columns,
  data,
  loading = false,
}: Props<TData, TValue>) {
  const [sorting, setSorting] =
    React.useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,

    state: {
      sorting,
    },

    onSortingChange: setSorting,

    getCoreRowModel: getCoreRowModel(),

    getSortedRowModel: getSortedRowModel(),

    getPaginationRowModel:
      getPaginationRowModel(),
  });

  if (loading) {
    return (
      <Card>
        <CardContent className="space-y-3 py-6">
          {Array.from({ length: 8 }).map(
            (_, i) => (
              <Skeleton
                key={i}
                className="h-12 w-full"
              />
            )
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="overflow-auto p-0">
        <Table>
          <TableHeader>
            {table
              .getHeaderGroups()
              .map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                >
                  {headerGroup.headers.map(
                    (header) => (
                      <TableHead
                        key={header.id}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column
                                .columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    )
                  )}
                </TableRow>
              ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows
              .length ? (
              table
                .getRowModel()
                .rows.map((row) => (
                  <TableRow key={row.id}>
                    {row
                      .getVisibleCells()
                      .map((cell) => (
                        <TableCell
                          key={cell.id}
                        >
                          {flexRender(
                            cell.column
                              .columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center text-muted-foreground"
                >
                  No employees found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between border-t px-6 py-4">
          <div className="text-sm text-muted-foreground">
            Showing{" "}
            {table.getRowModel().rows.length} of{" "}
            {data.length} employees
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              disabled={
                !table.getCanPreviousPage()
              }
              onClick={() =>
                table.previousPage()
              }
            >
              <ChevronLeft className="size-4" />
            </Button>

            <span className="text-sm">
              Page{" "}
              {table.getState().pagination
                .pageIndex + 1}{" "}
              of{" "}
              {table.getPageCount()}
            </span>

            <Button
              variant="outline"
              size="icon"
              disabled={
                !table.getCanNextPage()
              }
              onClick={() =>
                table.nextPage()
              }
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}