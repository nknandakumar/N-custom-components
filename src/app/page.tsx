import Link from "next/link";
import { CardFullCoverage } from "../components/ui/card-full-coverage";
export default function Home() {
	return (
		<div className="min-h-screen bg-black">
			{/* Header */}
			
    < CardFullCoverage>
    <header className="border-b border-neutral-800">
				<div className="container text-center mx-auto px-6 py-8">
					<h1 className="text-5xl font-bold text-white mb-2">
						Custom Components
					</h1>
					<p className="text-neutral-400 text-lg">
						A collection of beautiful, interactive UI components built with
						Aceternity UI
					</p>
				</div>
			</header>
    </CardFullCoverage>
			{/* Main Content */}
			<main className="container mx-auto px-6 py-12">
				{/* Hero Section */}
				<div className="text-center mb-16">
					<h2 className="text-3xl font-bold text-white mb-4">
						Discover Amazing Components
					</h2>
					<p className="text-neutral-400 text-xl max-w-2xl mx-auto">
						Explore our collection of custom components featuring stunning
						animations, interactive effects, and modern design patterns.
					</p>
				</div>

				{/* Component Categories */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{/* Spotlight Cards */}
					<Link href="/components/spotlight-cards" className="group">
						<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 hover:border-neutral-700 transition-all duration-300 group-hover:bg-neutral-800">
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-xl font-bold text-white">
									Spotlight Cards
								</h3>
								<svg
									className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 5l7 7-7 7"
									/>
								</svg>
							</div>
							<p className="text-neutral-400 mb-4">
								Interactive cards with spotlight effects, hover animations, and
								dynamic backgrounds.
							</p>
							<div className="flex items-center text-sm text-neutral-500">
								<span>3 components</span>
								<span className="mx-2">•</span>
								<span>Aceternity UI</span>
							</div>
						</div>
					</Link>

					{/* Coming Soon - Other Categories */}
					<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 opacity-50">
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-xl font-bold text-white">Animated Buttons</h3>
							<span className="text-xs bg-neutral-700 text-neutral-300 px-2 py-1 rounded">
								Coming Soon
							</span>
						</div>
						<p className="text-neutral-400 mb-4">
							Beautiful animated buttons with hover effects and
							micro-interactions.
						</p>
						<div className="flex items-center text-sm text-neutral-500">
							<span>0 components</span>
							<span className="mx-2">•</span>
							<span>In Development</span>
						</div>
					</div>

					<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 opacity-50">
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-xl font-bold text-white">
								Loading Animations
							</h3>
							<span className="text-xs bg-neutral-700 text-neutral-300 px-2 py-1 rounded">
								Coming Soon
							</span>
						</div>
						<p className="text-neutral-400 mb-4">
							Creative loading spinners and progress indicators with smooth
							animations.
						</p>
						<div className="flex items-center text-sm text-neutral-500">
							<span>0 components</span>
							<span className="mx-2">•</span>
							<span>In Development</span>
						</div>
					</div>

					<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 opacity-50">
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-xl font-bold text-white">Navigation Menus</h3>
							<span className="text-xs bg-neutral-700 text-neutral-300 px-2 py-1 rounded">
								Coming Soon
							</span>
						</div>
						<p className="text-neutral-400 mb-4">
							Modern navigation components with smooth transitions and hover
							effects.
						</p>
						<div className="flex items-center text-sm text-neutral-500">
							<span>0 components</span>
							<span className="mx-2">•</span>
							<span>In Development</span>
						</div>
					</div>

					<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 opacity-50">
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-xl font-bold text-white">Form Elements</h3>
							<span className="text-xs bg-neutral-700 text-neutral-300 px-2 py-1 rounded">
								Coming Soon
							</span>
						</div>
						<p className="text-neutral-400 mb-4">
							Interactive form components with validation and animated feedback.
						</p>
						<div className="flex items-center text-sm text-neutral-500">
							<span>0 components</span>
							<span className="mx-2">•</span>
							<span>In Development</span>
						</div>
					</div>

					<div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 opacity-50">
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-xl font-bold text-white">
								Data Visualizations
							</h3>
							<span className="text-xs bg-neutral-700 text-neutral-300 px-2 py-1 rounded">
								Coming Soon
							</span>
						</div>
						<p className="text-neutral-400 mb-4">
							Animated charts, graphs, and data visualization components.
						</p>
						<div className="flex items-center text-sm text-neutral-500">
							<span>0 components</span>
							<span className="mx-2">•</span>
							<span>In Development</span>
						</div>
					</div>
				</div>

				{/* Footer */}
				<div className="text-center mt-16 pt-8 border-t border-neutral-800">
					<p className="text-neutral-500">
						Built with Next.js, Tailwind CSS, and Aceternity UI
					</p>
				</div>
			</main>
		</div>
	);
}
