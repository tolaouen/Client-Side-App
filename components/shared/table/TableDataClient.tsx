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
	ChevronLeft,
	ChevronRight,
	ChevronsLeft,
	ChevronsRight,
} from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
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
	badgeVariants?: Record<
		string,
		"default" | "secondary" | "destructive" | "outline"
	>;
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
	searchFields?: (keyof T)[];
	defaultPageSize?: number;
	pageSizeOptions?: number[];
	caption?: string;
	className?: string;
}

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function SortIcon({ state }: { state: "asc" | "desc" | "none" }) {
	if (state === "asc")
		return <ChevronUp className="ml-1 h-3.5 w-3.5 shrink-0" />;
	if (state === "desc")
		return <ChevronDown className="ml-1 h-3.5 w-3.5 shrink-0" />;
	return <ChevronsUpDown className="ml-1 h-3.5 w-3.5 shrink-0 opacity-40" />;
}

function renderCell<T>(
	col: ColumnDef<T>,
	value: unknown,
	row: T,
): React.ReactNode {
	if (col.render) return col.render(value, row);
	switch (col.type) {
		case "currency":
			return (
				<span className="font-semibold tabular-nums">
					${Number(value).toLocaleString()}
				</span>
			);
		case "percent":
			return Number(value) > 0 ? (
				<Badge
					variant="outline"
					className="border-rose-200 bg-rose-50 text-rose-600 font-semibold">
					-{value as any}%
				</Badge>
			) : (
				<span className="text-muted-foreground">—</span>
			);
		case "badge": {
			const variant = col.badgeVariants?.[String(value)] ?? "secondary";
			const cls = col.badgeClasses?.[String(value)] ?? "";
			return (
				<Badge variant={variant} className={cls}>
					{String(value)}
				</Badge>
			);
		}
		case "image":
			return value ? (
				<img
					src={String(value)}
					alt="cover"
					className="h-10 w-16 rounded-md object-cover shadow-sm"
					onError={(e) => {
						(e.target as HTMLImageElement).style.display = "none";
					}}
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
	defaultPageSize = 10,
	pageSizeOptions = [5, 10, 20, 50],
	caption,
	className,
}: TableDataClientProps<T>) {
	const [search, setSearch] = React.useState("");
	const [sortKey, setSortKey] = React.useState<keyof T | null>(null);
	const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
	const [pageIndex, setPageIndex] = React.useState(0);
	const [pageSize, setPageSize] = React.useState(defaultPageSize);

	// Reset to page 0 whenever search or sort changes
	React.useEffect(() => {
		setPageIndex(0);
	}, [search, sortKey, sortDir]);

	// ── Sort ──────────────────────────────────
	const handleSort = (key: keyof T) => {
		if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
		else {
			setSortKey(key);
			setSortDir("asc");
		}
	};

	// ── Filter → Sort → Paginate ──────────────
	const { displayedRows, totalFiltered, pageCount } = React.useMemo(() => {
		let rows = [...data];

		// 1. Filter
		if (search.trim()) {
			const q = search.toLowerCase();
			const fields =
				searchFields ?? (Object.keys(data[0] ?? {}) as (keyof T)[]);
			rows = rows.filter((row) =>
				fields.some((f) =>
					String(row[f] ?? "")
						.toLowerCase()
						.includes(q),
				),
			);
		}

		// 2. Sort
		if (sortKey) {
			rows.sort((a, b) => {
				const av = a[sortKey],
					bv = b[sortKey];
				const cmp =
					typeof av === "number" && typeof bv === "number"
						? av - bv
						: String(av).localeCompare(String(bv));
				return sortDir === "asc" ? cmp : -cmp;
			});
		}

		const totalFiltered = rows.length;
		const pageCount = Math.max(1, Math.ceil(totalFiltered / pageSize));

		// 3. Paginate
		const start = pageIndex * pageSize;
		const displayedRows = rows.slice(start, start + pageSize);

		return { displayedRows, totalFiltered, pageCount };
	}, [data, search, sortKey, sortDir, pageIndex, pageSize, searchFields]);

	// ── Action column injection ────────────────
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

	const from = totalFiltered === 0 ? 0 : pageIndex * pageSize + 1;
	const to = Math.min((pageIndex + 1) * pageSize, totalFiltered);

	return (
		<div className={cn("space-y-3", className)}>
			{/* ── Table ── */}
			<div className="rounded-lg border overflow-x-auto max-w-full max-h-170">
				<Table className="w-full">
					{caption && (
						<caption className="text-xs text-muted-foreground pb-3">
							{caption}
						</caption>
					)}

					<TableHeader>
						<TableRow className="bg-muted/40">
							{resolvedColumns.map((col) => {
								const isSortable =
									col.sortable !== false && col.key !== "action";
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
											isSortable &&
												"cursor-pointer hover:text-foreground transition-colors",
										)}
										onClick={() =>
											isSortable && handleSort(col.key as keyof T)
										}>
										<span className="inline-flex items-center">
											{col.label}
											{isSortable && (
												<SortIcon
													state={sortState as "asc" | "desc" | "none"}
												/>
											)}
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
									className="h-32 text-center text-muted-foreground text-sm">
									{search
										? `No results found for "${search}".`
										: "No data available."}
								</TableCell>
							</TableRow>
						) : (
							displayedRows.map((row) => (
								<TableRow
									key={row.id}
									className="h-14 border-b transition-colors hover:bg-muted/50">
									{resolvedColumns.map((col) => {
										if (col.key === "action") {
											return (
												<TableCell
													key="action"
													className={cn(
														"text-center",
														col.sticky && "sticky right-0 z-10 bg-background",
													)}>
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
																						"hover:text-destructive hover:bg-destructive/10",
																				)}
																				onClick={() => act.onClick(row)}>
																				{act.icon}
																			</Button>
																		</TooltipTrigger>
																		<TooltipContent side="top">
																			<p>{act.label}</p>
																		</TooltipContent>
																	</Tooltip>
																</TooltipProvider>
															))}
														</div>
													) : (
														<DropdownMenu>
															<DropdownMenuTrigger asChild>
																<Button
																	variant="ghost"
																	size="icon"
																	className="h-10 w-10 bg-red-600 rounded-full">
																	<MoreHorizontal className="h-4 w-4" />
																</Button>
															</DropdownMenuTrigger>
															<DropdownMenuContent align="end">
																{actions?.map((act, i) => (
																	<DropdownMenuItem
																		key={i}
																		onClick={() => act.onClick(row)}
																		className={cn(
																			act.variant === "destructive" &&
																				"text-destructive focus:text-destructive",
																		)}>
																		{act.icon && (
																			<span className="mr-2 h-4 w-4">
																				{act.icon}
																			</span>
																		)}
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
													col.align === "right" && "text-right",
												)}>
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

			{/* ── Pagination ── */}
			<div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-1 text-sm text-muted-foreground">
				{/* Row count info */}
				<span className="shrink-0">
					{totalFiltered === 0
						? "No rows"
						: `${from}–${to} of ${totalFiltered} row${
								totalFiltered !== 1 ? "s" : ""
						  }`}
				</span>

				<div className="flex items-center gap-4">
					{/* Page size selector */}
					<div className="flex items-center gap-2">
						<span className="whitespace-nowrap">Rows per page</span>
						<Select
							value={String(pageSize)}
							onValueChange={(v) => {
								setPageSize(Number(v));
								setPageIndex(0);
							}}>
							<SelectTrigger className="h-8 w-16">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{pageSizeOptions.map((s) => (
									<SelectItem key={s} value={String(s)}>
										{s}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					{/* Page navigation */}
					<div className="flex items-center gap-1">
						<span className="px-2 whitespace-nowrap">
							Page {pageIndex + 1} of {pageCount}
						</span>
						<Button
							variant="outline"
							size="icon"
							className="h-8 w-8"
							onClick={() => setPageIndex(0)}
							disabled={pageIndex === 0}>
							<ChevronsLeft className="h-4 w-4" />
						</Button>
						<Button
							variant="outline"
							size="icon"
							className="h-8 w-8"
							onClick={() => setPageIndex((p) => p - 1)}
							disabled={pageIndex === 0}>
							<ChevronLeft className="h-4 w-4" />
						</Button>

						<Button
							variant="outline"
							size="icon"
							className="h-8 w-8"
							onClick={() => setPageIndex((p) => p + 1)}
							disabled={pageIndex >= pageCount - 1}>
							<ChevronRight className="h-4 w-4" />
						</Button>
						<Button
							variant="outline"
							size="icon"
							className="h-8 w-8"
							onClick={() => setPageIndex(pageCount - 1)}
							disabled={pageIndex >= pageCount - 1}>
							<ChevronsRight className="h-4 w-4" />
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
}
