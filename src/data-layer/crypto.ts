import { cryptoResponseSchema, type PaginationInfo } from "@/types";

export async function fetchCoinGecko({ limit, offset }: PaginationInfo) {
	const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true&page=${encodeURIComponent(
		offset,
	)}&per_page=${encodeURIComponent(limit)}&order=market_cap_desc`;

	const res = await fetch(url);
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(
			`CoinGecko request failed: ${res.status} ${res.statusText} ${text}`,
		);
	}

	const data = await res.json();

	const parsed = cryptoResponseSchema.safeParse(data);

	if (parsed.success) {
		return {
			data: parsed.data,
			paginationInfo: {
				limit: limit,
				offset: offset,
			},
		};
	}

	throw parsed.error;
}
