"use client";

import { Switch } from "@/components";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function Header() {
	const [darkMode, setDarkMode] = useState<boolean>(false);

	useEffect(() => {
		setDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
	}, []);

	// Update HTML class when mode changes
	useEffect(() => {
		document.documentElement.className = darkMode ? "dark" : "light";
	}, [darkMode]);

	function toggleDarkMode(value: boolean) {
		setDarkMode(value);
	}

	return (
		<nav className="flex items-center justify-between px-6 h-[72px] border-b border-border">
			<h4 className="text-foreground font-bold">CRYPTO TRACKER</h4>
			<div className="flex items-center justify-end gap-2 relative">
				<Sun size={14} className="absolute right-px pointer-events-none" />
				<Moon size={14} className="absolute left-px pointer-events-none" />
				<Switch checked={darkMode} onCheckedChange={toggleDarkMode} />
			</div>
		</nav>
	);
}
