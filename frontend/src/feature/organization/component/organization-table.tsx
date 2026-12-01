import * as React from "react";
import {
  type ColumnDef,
  type PaginationState,
  type SortingState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface Props<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  loading?: boolean;
  pagination: Pagination;
  sorting: SortingState;
  onSortingChange: (
    sorting: SortingState
  ) => void;
  onPageChange: (
    page: number
  ) => void;
}

export function OrganizationTable<TData, TValue>({
  columns,
  data,
  loading = false,
  pagination,
  sorting,
  onSortingChange,
  onPageChange,
}: Props<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,

    state: {
      sorting,
      pagination: {
        pageIndex: pagination.page - 1,
        pageSize: pagination.limit,
      },
    },

    manualPagination: true,
    manualSorting: true,

    pageCount: pagination.totalPages,

    getCoreRowModel:
      getCoreRowModel(),

    onSortingChange: (updater) => {
      const next =
        typeof updater === "function"
          ? updater(sorting)
          : updater;

      onSortingChange(next);
    },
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
        <div className="h-[calc(100vh-300px)] overflow-y-auto">

        <Table className="">
          <TableHeader className="sticky top-0 bg-background  z-10 ">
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
                        className="p-4"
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
            {data.length ? (
              data.map((_, index) => {
                const row =
                  table.getRowModel()
                    .rows[index];

                return (
                  <TableRow key={row.id}
                  // className="p-8"
                  >
                    {row
                      .getVisibleCells()
                      .map((cell) => (
                        <TableCell
                          key={cell.id}
                            className="p-4"
                        >
                          {flexRender(
                            cell.column
                              .columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center"
                >
                  No item found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        </div>

        <div className="flex items-center justify-between border-t px-6 py-4">
          <div className="text-sm text-muted-foreground">
            Showing{" "}
            {data.length} of{" "}
            {pagination.total} items
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm">
              Page {pagination.page} of{" "}
              {pagination.totalPages}
            </span>

            <Button
              variant="outline"
              size="icon"
              disabled={
                pagination.page === 1
              }
              onClick={() =>
                onPageChange(
                  pagination.page - 1
                )
              }
            >
              <ChevronLeft className="size-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={
                pagination.page >=
                pagination.totalPages
              }
              onClick={() =>
                onPageChange(
                  pagination.page + 1
                )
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