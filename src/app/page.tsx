import { Header, TrackerTable } from "@/components";

export default function Home() {
	return (
		<main className="min-h-screen flex flex-col">
			<Header />
			<TrackerTable />
		</main>
	);
}
