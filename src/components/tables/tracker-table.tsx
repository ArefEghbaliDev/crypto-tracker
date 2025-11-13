"use client";

import type { ColumnDef } from "@tanstack/react-table";
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Skeleton,
	Switch,
	ResponsiveDataView,
} from "@/components";
import { useFetchCrypto } from "@/hooks";
import { Star } from "lucide-react";
import { useState } from "react";
import type { CryptoResponse, SparklineWeekly } from "@/types";
import {
	addToFavorites,
	cn,
	getFavoritesFromStorage,
	removeFromFavorites,
} from "@/utils";

const columns: ColumnDef<CryptoResponse>[] = [
	{
		accessorKey: "name",
		header: "COIN",
		cell: ({ row }) => (
			<div className="flex items-center justify-start gap-2">
				<Avatar>
					<AvatarImage src={row.original.image} alt={row.original.name} />
					<AvatarFallback>
						<Skeleton className="w-10 h-10" />
					</AvatarFallback>
				</Avatar>
				<p className="text-foreground">
					{row.original.name.toUpperCase()}/{row.original.symbol.toUpperCase()}
				</p>
			</div>
		),
	},
	{
		accessorKey: "current_price",
		header: "PRICE",
		cell: ({ row }) => `$${row.original.current_price.toLocaleString()}`,
	},
	{
		accessorKey: "price_change_percentage_24h",
		header: "24H CHANGE",
		cell: ({ row }) => (
			<p
				className={cn("text-foreground", {
					"text-green-400": row.original.price_change_percentage_24h > 0,
					"text-red-400": row.original.price_change_percentage_24h < 0,
				})}
			>
				{row.original.price_change_percentage_24h.toFixed(2)}%
			</p>
		),
	},
	{
		id: "sparkline",
		header: "CHART (7D)",
		cell: ({ row }) => <Sparkline data={row.original.sparkline_in_7d.price} />,
		enableResizing: false,
		size: 90,
		minSize: 90,
		maxSize: 90,
	},
	{
		id: "favorite",
		header: "FAVORITE",
		cell: ({ row }) => (
			<FavoriteButton key={row.original.id} id={row.original.id} />
		),
		minSize: 200,
		size: 200,
		maxSize: 200,
	},
];

const emptyArray: CryptoResponse[] = [];

export function TrackerTable() {
	const { data, isLoading, isError, fetchMore, favoriteMode, setFavoriteMode } =
		useFetchCrypto();

	return (
		<section className="p-6 flex flex-col gap-6 flex-1">
			<div className="flex items-center max-xs:justify-between justify-start gap-6">
				<p className="text-foreground">Favorites Only Mode</p>
				<Switch checked={favoriteMode} onCheckedChange={setFavoriteMode} />
			</div>
			<ResponsiveDataView
				columns={columns}
				data={data?.data ?? emptyArray}
				enablePagination={true}
				pagination={data?.paginationInfo}
				refetch={fetchMore}
				isLoading={isLoading}
				isError={isError}
				Template={CryptoTemplate}
				className="flex-1 min-h-[531px] border-t rounded-none"
			/>
		</section>
	);
}

function CryptoTemplate({ item }: { item: CryptoResponse }) {
	return (
		<div className="rounded-md p-4 flex flex-col gap-2 border border-border">
			<div className="flex items-center justify-start gap-4">
				<FavoriteButton id={item.id} key={item.id} />
				<p className="text-foreground max-w-[220px] truncate">
					{item.name.toUpperCase()}/{item.symbol.toUpperCase()}
				</p>
			</div>
			<div className="flex items-end justify-between gap-4 pl-10">
				<div className="flex flex-col gap-2">
					<p className="text-foreground">
						${item.current_price.toLocaleString()}
					</p>
					<p
						className={cn("text-foreground", {
							"text-green-400": item.price_change_percentage_24h > 0,
							"text-red-400": item.price_change_percentage_24h < 0,
						})}
					>
						{item.price_change_percentage_24h.toFixed(2)}%
					</p>
				</div>
				<Sparkline data={item.sparkline_in_7d.price} width={120} height={60} />
			</div>
		</div>
	);
}

function FavoriteButton({ id }: { id: string }) {
	const [isFavorite, setIsFavorite] = useState<boolean>(() => {
		const favorites = getFavoritesFromStorage();
		return !!favorites.find((prev) => prev === id);
	});

	function toggleFavorite() {
		if (isFavorite) {
			removeFromFavorites(id);
			setIsFavorite(false);
		} else {
			addToFavorites(id);
			setIsFavorite(true);
		}
	}

	return (
		<button
			className="border-none bg-transparent focus:outline-none group"
			onClick={toggleFavorite}
			data-fav={isFavorite}
		>
			<Star size={24} className={cn("group-data-[fav=true]:fill-amber-400")} />
		</button>
	);
}

type SparkLineProps = {
	data: SparklineWeekly["price"];
	width?: number;
	height?: number;
	strokeWidth?: 1.5;
};

function Sparkline({
	data,
	width = 120,
	height = 40,
	strokeWidth = 1.5,
}: SparkLineProps) {
	if (!data || data.length === 0) return null;

	// Calculate min and max for scaling
	const min = Math.min(...data);
	const max = Math.max(...data);
	const range = max - min;

	// Determine if price is going up or down
	const isPositive = data[data.length - 1] >= data[0];
	const color = isPositive ? "#10b981" : "#ef4444"; // green or red

	// Generate SVG path points
	const points = data.map((value, index) => {
		const x = (index / (data.length - 1)) * width;
		const y = height - ((value - min) / range) * height;
		return `${x},${y}`;
	});

	const pathD = `M ${points.join(" L ")}`;

	return (
		<svg width={width} height={height} className="sparkline">
			<path
				d={pathD}
				fill="none"
				stroke={color}
				strokeWidth={strokeWidth}
				strokeLinecap="round"
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}
