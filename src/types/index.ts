import type { ColumnDef } from "@tanstack/react-table";
import type { ComponentType } from "react";
import z from "zod/v4";

export const paginationInfoSchema = z.object({
	offset: z.number().int(),
	limit: z.number().int().positive(),
});

export type PaginationInfo = z.infer<typeof paginationInfoSchema>;

export type QueryReturn<T extends Record<string, any> = Record<string, any>> = {
	paginationInfo: PaginationInfo;
	data: T;
};

export const sparklineWeeklySchema = z.object({
	price: z.array(z.number()),
});
export type SparklineWeekly = z.infer<typeof sparklineWeeklySchema>;

export const cryptoResponseBaseSchema = z.object({
	id: z.string(),
	symbol: z.string(),
	name: z.string(),
	image: z.string(),
	current_price: z.number().nonnegative(),
	price_change_percentage_24h: z.number(),
	sparkline_in_7d: sparklineWeeklySchema,
});
export type CryptoResponse = z.infer<typeof cryptoResponseBaseSchema>;
export const cryptoResponseSchema = z.array(cryptoResponseBaseSchema);

export const favoritesSchema = z.preprocess(
	(val) => (typeof val === "string" ? JSON.parse(val) : val),
	z.array(z.string()),
);

type PaginationProps =
	| { enablePagination?: false }
	| {
			enablePagination: true;
			pagination: PaginationInfo | undefined;
			refetch: (pageNumber: number) => void;
	  };

export type DataTableProps<TData, TValue> = {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	isLoading?: boolean;
	isError?: boolean | undefined;
	className?: string;
} & PaginationProps;

export type ResponsiveDataViewProps<TData, TValue> = DataTableProps<
	TData,
	TValue
> &
	PaginationProps & {
		Template: ComponentType<{ item: TData }>;
	};

export type DataCardProps<TData, TValue> = Omit<
	ResponsiveDataViewProps<TData, TValue>,
	"columns"
> &
	PaginationProps;
