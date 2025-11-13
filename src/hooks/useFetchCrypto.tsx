"use client";

import { fetchCoinGecko } from "@/data-layer";
import { usePaginationQuery } from "./usePaginationQuery";
import {
	type CryptoResponse,
	type PaginationInfo,
	type QueryReturn,
} from "@/types";
import { useState } from "react";
import { keepPreviousData } from "@tanstack/react-query";
import { getFavoritesFromStorage } from "@/utils";

export function useFetchCrypto() {
	const [favoriteMode, setFavoriteMode] = useState<boolean>(false);
	const query = usePaginationQuery<
		QueryReturn<CryptoResponse[]>,
		PaginationInfo
	>({
		queryKey: ["crypto"],
		queryFn: fetchCoinGecko,
		args: {
			limit: 10,
			offset: 1,
		},
		retry: false,
		refetchInterval: 30000,
		placeholderData: keepPreviousData,
		select: (data) => {
			if (favoriteMode) {
				const savedFavorites = getFavoritesFromStorage();
				const favorites = data.data.filter((prev) =>
					savedFavorites.some((fav) => fav === prev.id),
				);

				return {
					data: favorites,
					paginationInfo: data.paginationInfo,
				};
			}

			return data;
		},
	});

	return {
		...query,
		favoriteMode,
		setFavoriteMode,
	};
}
