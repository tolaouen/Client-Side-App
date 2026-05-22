"use client";
 
import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
 
// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
 
export type ColumnType =
  | "text"
  | "number"
  | "badge"
  | "image"
  | "currency"
  | "percent"
  | "time";
 
export interface ColumnDef<T> {
  key: keyof T | "action";
  label: string;
  type?: ColumnType;
  width?: string;
  sortable?: boolean;
  sticky?: boolean;
  render?: (value: unknown, row: T) => React.ReactNode;
  badgeVariants?: Record<string, "default" | "secondary" | "destructive" | "outline">;
  badgeClasses?: Record<string, string>;
  align?: "left" | "center" | "right";
}
 
export interface RowAction<T> {
  label: string;
  icon?: React.ReactNode;
  onClick: (row: T) => void;
  variant?: "default" | "destructive";
}
 
export interface TableDataClientProps<T extends { id: number | string }> {
  data: T[];
  columns: ColumnDef<T>[];
  actions?: RowAction<T>[];
  /** Fields to search across */
  searchFields?: (keyof T)[];
  /** Max rows shown before search is required (default: 20) */
  displayLimit?: number;
  caption?: string;
  className?: string;
}
 
// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
 
function SortIcon({ state }: { state: "asc" | "desc" | "none" }) {
  if (state === "asc") return <ChevronUp className="ml-1 h-3.5 w-3.5 shrink-0" />;
  if (state === "desc") return <ChevronDown className="ml-1 h-3.5 w-3.5 shrink-0" />;
  return <ChevronsUpDown className="ml-1 h-3.5 w-3.5 shrink-0 opacity-40" />;
}
 
function renderCell<T>(col: ColumnDef<T>, value: unknown, row: T): React.ReactNode {
  if (col.render) return col.render(value, row);
  switch (col.type) {
    case "currency":
      return <span className="font-semibold tabular-nums">${Number(value).toLocaleString()}</span>;
    case "percent":
      return Number(value) > 0 ? (
        <Badge variant="outline" className="border-rose-200 bg-rose-50 text-rose-600 font-semibold">
          -{value as any}%
        </Badge>
      ) : (
        <span className="text-muted-foreground">—</span>
      );
    case "badge": {
      const variant = col.badgeVariants?.[String(value)] ?? "secondary";
      const cls = col.badgeClasses?.[String(value)] ?? "";
      return <Badge variant={variant} className={cls}>{String(value)}</Badge>;
    }
    case "image":
      return value ? (
        <img
          src={String(value)}
          alt="cover"
          className="h-10 w-16 rounded-md object-cover shadow-sm"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      ) : (
        <div className="h-10 w-16 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-xs">
          No img
        </div>
      );
    case "time":
      return <span className="font-mono text-xs">{String(value)}</span>;
    case "number":
      return <span className="tabular-nums">{String(value)}</span>;
    default:
      return String(value ?? "");
  }
}
 
// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
 
export function TableDataClient<T extends { id: number | string }>({
  data,
  columns,
  actions,
  searchFields,
  displayLimit = 20,
  caption,
  className,
}: TableDataClientProps<T>) {
  const [search, setSearch] = React.useState("");
  const [sortKey, setSortKey] = React.useState<keyof T | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
 
  const isSearching = search.trim().length > 0;
 
  // ── Sort ──────────────────────────────────
  const handleSort = (key: keyof T) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  };
 
  // ── Filter + Slice ─────────────────────────
  const { displayedRows } = React.useMemo(() => {
    let rows = [...data];
 
    if (isSearching) {
      const q = search.toLowerCase();
      const fields = searchFields ?? (Object.keys(data[0] ?? {}) as (keyof T)[]);
      rows = rows.filter((row) =>
        fields.some((f) => String(row[f] ?? "").toLowerCase().includes(q))
      );
    }
 
    if (sortKey) {
      rows.sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        const cmp =
          typeof av === "number" && typeof bv === "number"
            ? av - bv
            : String(av).localeCompare(String(bv));
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
 
    const totalFiltered = rows.length;
 
    // Only slice when NOT searching — searching shows all matches
    if (!isSearching && rows.length > displayLimit) {
      rows = rows.slice(0, displayLimit);
    }
 
    return { displayedRows: rows, totalFiltered };
  }, [data, search, sortKey, sortDir, searchFields, displayLimit, isSearching]);
 
  // ── Inject action column ───────────────────
  const resolvedColumns = React.useMemo(() => {
    if (actions?.length && !columns.find((c) => c.key === "action")) {
      return [
        ...columns,
        {
          key: "action" as const,
          label: "Actions",
          width: "80px",
          sticky: true,
          align: "center" as const,
          sortable: false,
        } as ColumnDef<T>,
      ];
    }
    return columns;
  }, [columns, actions]);
 
  const hiddenCount = data.length - displayLimit;
 
  return (
    <div className={cn("space-y-3", className)}>
      {/* ── Table ── */}
      <div className="rounded-lg border overflow-x-auto">
        <Table>
          {caption && (
            <caption className="text-xs text-muted-foreground pb-3">{caption}</caption>
          )}
 
          <TableHeader>
            <TableRow className="bg-muted/40">
              {resolvedColumns.map((col) => {
                const isSortable = col.sortable !== false && col.key !== "action";
                const sortState = sortKey === col.key ? sortDir : "none";
                return (
                  <TableHead
                    key={String(col.key)}
                    style={{ width: col.width, minWidth: col.width }}
                    className={cn(
                      "text-xs font-semibold uppercase tracking-wider select-none whitespace-nowrap",
                      col.align === "center" && "text-center",
                      col.align === "right" && "text-right",
                      col.sticky && "sticky right-0 z-20 bg-muted/40",
                      isSortable && "cursor-pointer hover:text-foreground transition-colors"
                    )}
                    onClick={() => isSortable && handleSort(col.key as keyof T)}
                  >
                    <span className="inline-flex items-center">
                      {col.label}
                      {isSortable && <SortIcon state={sortState as "asc" | "desc" | "none"} />}
                    </span>
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
 
          <TableBody>
            {displayedRows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={resolvedColumns.length}
                  className="h-32 text-center text-muted-foreground text-sm"
                >
                  No results found for &ldquo;{search}&rdquo;.
                </TableCell>
              </TableRow>
            ) : (
              displayedRows.map((row) => (
                <TableRow key={row.id} className="h-14 border-b transition-colors hover:bg-muted/50">
                  {resolvedColumns.map((col) => {
                    if (col.key === "action") {
                      return (
                        <TableCell
                          key="action"
                          className={cn("text-center", col.sticky && "sticky right-0 z-10 bg-background")}
                        >
                          {actions && actions.length <= 2 ? (
                            <div className="flex justify-center gap-1">
                              {actions.map((act, i) => (
                                <TooltipProvider key={i} delayDuration={200}>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        size="icon"
                                        variant="ghost"
                                        className={cn(
                                          "h-8 w-8",
                                          act.variant === "destructive" &&
                                            "hover:text-destructive hover:bg-destructive/10"
                                        )}
                                        onClick={() => act.onClick(row)}
                                      >
                                        {act.icon}
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent side="top"><p>{act.label}</p></TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              ))}
                            </div>
                          ) : (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 bg-red-600">
                                  <MoreHorizontal className="h-4 w-4 " />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                {actions?.map((act, i) => (
                                  <DropdownMenuItem
                                    key={i}
                                    onClick={() => act.onClick(row)}
                                    className={cn(
                                      act.variant === "destructive" &&
                                        "text-destructive focus:text-destructive"
                                    )}
                                  >
                                    {act.icon && <span className="mr-2 h-4 w-4">{act.icon}</span>}
                                    {act.label}
                                  </DropdownMenuItem>
                                ))}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </TableCell>
                      );
                    }
 
                    const value = row[col.key as keyof T];
                    return (
                      <TableCell
                        key={String(col.key)}
                        className={cn(
                          col.align === "center" && "text-center",
                          col.align === "right" && "text-right"
                        )}
                      >
                        {renderCell(col, value, row)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
 