"use client";

import {
	Empty,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
	TablePagination,
} from "@/components";
import { Frown } from "lucide-react";
import type { DataCardProps } from "@/types";
import { cn } from "@/utils";

export function DataCard<TData, TValue>({
	data,
	isLoading = false,
	isError = false,
	Template,
	className,
	...props
}: DataCardProps<TData, TValue>) {
	if (isError) {
		return (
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
		);
	}

	if (!isLoading && !isError && data.length === 0) {
		return (
			<Empty>
				<EmptyHeader>
					<EmptyTitle>No Data!</EmptyTitle>
					<EmptyDescription>
						No data for this table is available.
					</EmptyDescription>
				</EmptyHeader>
			</Empty>
		);
	}

	return (
		<div className={cn("flex flex-col gap-4", className)}>
			{data.map((d, i) => (
				<Template key={i} item={d} />
			))}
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
