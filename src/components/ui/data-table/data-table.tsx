"use client";
"use no memo";

import {
	type Column,
	type ColumnDef,
	flexRender,
	getCoreRowModel,
	useReactTable,
} from "@tanstack/react-table";

import {
	Button,
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components";
import { type ReactNode, useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpDown, Frown } from "lucide-react";
import { Skeleton } from "../skeleton";
import { cn } from "@/utils";
import type { PaginationInfo } from "@/types";

type DataTableProps<TData, TValue> = {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	isLoading?: boolean;
	isError?: boolean | undefined;
	className?: string;
} & (
	| { enablePagination?: false }
	| {
			enablePagination: true;
			pagination: PaginationInfo | undefined;
			refetch: (pageNumber: number) => void;
	  }
);

export function DataTable<TData, TValue>({
	columns,
	data,
	isLoading = false,
	isError = false,
	className,
	...props
}: DataTableProps<TData, TValue>) {
	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		defaultColumn: {
			size: 200,
		},
	});

	return (
		<div
			className={cn(
				"overflow-hidden rounded-md flex flex-col flex-1",
				className,
			)}
		>
			<Table>
				<TableHeader>
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id}>
							{headerGroup.headers.map((header) => {
								return (
									<TableHead
										key={header.id}
										style={{
											width: header.getSize(),
											minWidth: header.column.columnDef.minSize,
											maxWidth: header.column.columnDef.maxSize,
										}}
									>
										{header.isPlaceholder
											? null
											: flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)}
									</TableHead>
								);
							})}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{isLoading
						? Array.from({ length: 10 }).map((_, i) => (
								<TableRow key={i}>
									{table.getVisibleFlatColumns().map((col) => (
										<TableCell key={col.id} className="border-r">
											<Skeleton className="w-full h-8" />
										</TableCell>
									))}
								</TableRow>
							))
						: null}
					{isError ? (
						<TableRow>
							<TableCell colSpan={columns.length} className="border-r">
								<Empty>
									<EmptyHeader>
										<EmptyMedia>
											<Frown size={32} />
										</EmptyMedia>
										<EmptyTitle>Something went wrong!</EmptyTitle>
										<EmptyDescription>
											We could not fetch the data for this table
										</EmptyDescription>
									</EmptyHeader>
								</Empty>
							</TableCell>
						</TableRow>
					) : null}
					{!isLoading && !isError && table.getRowModel().rows?.length === 0 ? (
						<TableRow>
							<TableCell colSpan={columns.length} className="border-r">
								<Empty>
									<EmptyHeader>
										<EmptyTitle>No Data!</EmptyTitle>
										<EmptyDescription>
											No data for this table is available.
										</EmptyDescription>
									</EmptyHeader>
								</Empty>
							</TableCell>
						</TableRow>
					) : null}
					{table.getRowModel().rows?.length > 0 && !isLoading && !isError
						? table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={row.getIsSelected() && "selected"}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell
											key={cell.id}
											className="border-r"
											style={{
												width: cell.column.getSize(),
											}}
										>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</TableCell>
									))}
								</TableRow>
							))
						: null}
				</TableBody>
			</Table>
			{props.enablePagination === true && props.pagination && (
				<div className="flex justify-start">
					<TablePagination
						paginationInfo={props.pagination}
						refetch={props.refetch}
					/>
				</div>
			)}
		</div>
	);
}

type SortableHeaderProps<T> = {
	children: ReactNode;
	column: Column<T>;
};

export function SortableHeader<T>({
	children,
	column,
}: SortableHeaderProps<T>) {
	return (
		<Button
			variant="ghost"
			onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
			className={cn("px-0 has-[>svg]:px-0 text-fg-muted", {
				"text-fg-default": column.getIsSorted(),
			})}
		>
			{children}
			<ArrowUpDown width={9} height={9} />
		</Button>
	);
}

type TablePaginationProps = {
	refetch: (pageNumber: number) => void;
	paginationInfo: PaginationInfo;
};

export function TablePagination({
	paginationInfo,
	refetch,
}: TablePaginationProps) {
	const { offset } = paginationInfo;
	const [totalPages, setTotalPages] = useState<number>(offset);

	const fetchNext = useCallback(() => {
		const newOffset = offset + 1;
		setTotalPages((prev) => {
			if (newOffset > prev) {
				return prev + 1;
			}

			return prev;
		});
		refetch(newOffset);
	}, [offset, refetch]);

	const fetchPrev = useCallback(() => {
		const newOffset = offset - 1;
		refetch(newOffset);
	}, [offset, refetch]);

	const fetchPage = useCallback(
		(pageIndex: number) => {
			refetch(pageIndex + 1);
		},
		[refetch],
	);

	return (
		<div className="mt-4 flex items-center justify-end gap-4">
			<Button
				type="button"
				variant="outline"
				onClick={fetchPrev}
				disabled={offset === 1}
			>
				<ArrowLeft size={16} />
				<span className="max-md:hidden">Previous</span>
			</Button>
			<div className="flex items-center justify-center gap-2">
				{Array.from({ length: totalPages }).map((_, index) => {
					if (
						totalPages >= 4 &&
						index !== 0 &&
						index + 1 !== totalPages &&
						index + 1 !== offset
					) {
						return "...";
					}

					return (
						<Button
							type="button"
							variant="default"
							size={"icon"}
							disabled={index + 1 === offset}
							key={`page_${index}`}
							onClick={() => fetchPage(index)}
						>
							{index + 1}
						</Button>
					);
				})}
			</div>
			<Button type="button" variant="outline" onClick={fetchNext}>
				<span className="max-md:hidden">Next</span>
				<ArrowRight size={16} />
			</Button>
		</div>
	);
}
