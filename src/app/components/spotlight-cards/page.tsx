import Link from "next/link";
import { ComponentSelector } from "@/components/ui/component-selector";

export default function SpotlightCardsPage() {
	return (
		<div className="min-h-screen bg-black">
			{/* Header with Navigation */}
			<header className="border-b border-neutral-800">
				<div className="container mx-auto px-6 py-8">
					<div className="flex items-center gap-4 mb-4">
						<Link
							href="/"
							className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
						>
							<svg
								className="w-5 h-5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M15 19l-7-7 7-7"
								/>
							</svg>
							Back to Components
						</Link>
					</div>
					<h1 className="text-4xl font-bold text-white mb-2">
						Spotlight Cards
					</h1>
					<p className="text-neutral-400 text-lg">
						Interactive cards with spotlight effects, hover animations, and
						dynamic backgrounds
					</p>
				</div>
			</header>

			{/* Component Selector */}
			<ComponentSelector />
		</div>
	);
}
