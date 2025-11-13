"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import type { QueryReturn } from "@/types";
import { useCallback, useState } from "react";
import { deepMerge } from "@/utils";

type Props<
	Data extends QueryReturn,
	QueryFnArgs extends Record<string, any>,
> = {
	queryKey?: string[];
	queryFn: (args: QueryFnArgs) => Promise<Data>;
	args: QueryFnArgs;
} & Omit<UseQueryOptions<Data>, "queryKey" | "queryFn">;

export function usePaginationQuery<
	Data extends QueryReturn,
	QueryFnArgs extends Record<string, any>,
>({ queryFn, queryKey, args, ...props }: Props<Data, QueryFnArgs>) {
	const [variables, setVariables] = useState<QueryFnArgs>(args);
	const { data, isLoading, isError, isSuccess } = useQuery<Data>({
		queryFn: () => queryFn(variables),
		queryKey: [...queryKey!, variables],
		...props,
	});

	const refetch = useCallback((newVariables: Partial<QueryFnArgs>) => {
		setVariables((prev) => deepMerge(prev, newVariables));
	}, []);

	const fetchMore = useCallback((pageNumber: number) => {
		setVariables((prev) => ({
			...prev,
			offset: pageNumber,
		}));
	}, []);

	return {
		data,
		isLoading,
		isError,
		isSuccess,
		refetch,
		variables,
		fetchMore,
	};
}
