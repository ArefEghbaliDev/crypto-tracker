import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { favoritesSchema } from "@/types";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function deepMerge<T>(target: T, source: Partial<T>): T {
	if (Array.isArray(target) && Array.isArray(source)) {
		return [...source] as unknown as T;
	}

	if (typeof target === "object" && typeof source === "object") {
		const result: Record<string, unknown> = {
			...(target as Record<string, unknown>),
		};

		for (const key in source) {
			const targetValue = result[key];
			const sourceValue = source[key];

			if (typeof targetValue === "object" && typeof sourceValue === "object") {
				result[key] = deepMerge(targetValue, sourceValue);
			} else {
				result[key] = sourceValue;
			}
		}

		return result as T;
	}

	// For primitive types or mismatched types, overwrite
	return source as T;
}

export function getFavoritesFromStorage() {
	const savedFavorites = localStorage.getItem("favorites");
	const parsed = favoritesSchema.parse(savedFavorites ?? []);

	return parsed;
}

export function addToFavorites(id: string) {
	const favorites = getFavoritesFromStorage();

	localStorage.setItem("favorites", JSON.stringify([...favorites, id]));
}

export function removeFromFavorites(id: string) {
	const favorites = getFavoritesFromStorage();
	const newFavorites = favorites.filter((prev) => prev !== id);

	localStorage.setItem("favorites", JSON.stringify(newFavorites));
}
