"use client";

import type { ResponsiveDataViewProps } from "@/types";
import { DataCard, DataTable } from "@/components";

export function ResponsiveDataView<TData, TValue>({
	columns,
	data,
	isError,
	isLoading,
	Template,
	...props
}: ResponsiveDataViewProps<TData, TValue>) {
	return (
		<>
			<div className="max-md:hidden">
				<DataTable
					columns={columns}
					data={data}
					isLoading={isLoading}
					isError={isError}
					className="flex-1 min-h-[531px] border-t rounded-none"
					{...props}
				/>
			</div>
			<div className="md:hidden">
				<DataCard
					Template={Template}
					isLoading={isLoading}
					isError={isError}
					data={data}
					{...props}
				/>
			</div>
		</>
	);
}
