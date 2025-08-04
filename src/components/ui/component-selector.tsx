"use client";

import React, { useState } from "react";
import { CardSpotlight } from "./card-spotlight";
import { CardAlwaysVisible } from "./card-always-visible";
import { CardFullCoverage } from "./card-full-coverage";

const Step = ({ title }: { title: string }) => (
	<li className="flex items-center gap-2 text-sm">
		<div className="w-2 h-2 bg-blue-500 rounded-full"></div>
		{title}
	</li>
);

type ComponentType = "spotlight" | "always-visible" | "full-coverage";

export const ComponentSelector = () => {
	const [selectedComponent, setSelectedComponent] =
		useState<ComponentType>("spotlight");

	const renderComponent = () => {
		switch (selectedComponent) {
			case "spotlight":
				return (
					<CardSpotlight className="h-96 w-96">
						<p className="text-xl font-bold relative z-20 mt-2 text-white">
							Authentication steps
						</p>
						<div className="text-neutral-200 mt-4 relative z-20">
							Follow these steps to secure your account:
							<ul className="list-none mt-2 space-y-2">
								<Step title="Enter your email address" />
								<Step title="Create a strong password" />
								<Step title="Set up two-factor authentication" />
								<Step title="Verify your identity" />
							</ul>
						</div>
						<p className="text-neutral-300 mt-4 relative z-20 text-sm">
							Ensuring your account is properly secured helps protect your
							personal information and data.
						</p>
					</CardSpotlight>
				);
			case "always-visible":
				return (
					<CardAlwaysVisible className="h-96 w-96">
						<p className="text-xl font-bold relative z-20 mt-2 text-white">
							Welcome to our platform
						</p>
						<div className="text-neutral-200 mt-4 relative z-20">
							Discover amazing features:
							<ul className="list-none mt-2 space-y-2">
								<Step title="Real-time collaboration" />
								<Step title="Advanced analytics" />
								<Step title="Cloud integration" />
								<Step title="24/7 support" />
							</ul>
						</div>
						<p className="text-neutral-300 mt-4 relative z-20 text-sm">
							Experience the next generation of digital tools designed for
							modern teams.
						</p>
					</CardAlwaysVisible>
				);
			case "full-coverage":
				return (
					<CardFullCoverage className="h-96 w-96">
						<p className="text-xl font-bold text-white">Premium Features</p>
						<div className="text-neutral-200 mt-4">
							Unlock your potential with:
							<ul className="list-none mt-2 space-y-2">
								<Step title="AI-powered insights" />
								<Step title="Advanced security" />
								<Step title="Global infrastructure" />
								<Step title="Priority support" />
							</ul>
						</div>
						<p className="text-neutral-300 mt-4 text-sm">
							Take your business to the next level with our comprehensive suite
							of tools.
						</p>
					</CardFullCoverage>
				);
			default:
				return null;
		}
	};

	const getComponentTitle = () => {
		switch (selectedComponent) {
			case "spotlight":
				return "CardSpotlight (Hover Effect)";
			case "always-visible":
				return "CardAlwaysVisible (Always Visible)";
			case "full-coverage":
				return "CardFullCoverage (Full Coverage)";
			default:
				return "";
		}
	};

	return (
		<div className="flex flex-col items-center justify-center p-4 gap-8">
			{/* Component Selector */}
			<div className="flex gap-4 mb-8 flex-wrap justify-center">
				<button
					onClick={() => setSelectedComponent("spotlight")}
					className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
						selectedComponent === "spotlight"
							? "bg-blue-600 text-white shadow-lg"
							: "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
					}`}
				>
					CardSpotlight (Hover Effect)
				</button>
				<button
					onClick={() => setSelectedComponent("always-visible")}
					className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
						selectedComponent === "always-visible"
							? "bg-blue-600 text-white shadow-lg"
							: "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
					}`}
				>
					CardAlwaysVisible (Always Visible)
				</button>
				<button
					onClick={() => setSelectedComponent("full-coverage")}
					className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
						selectedComponent === "full-coverage"
							? "bg-blue-600 text-white shadow-lg"
							: "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
					}`}
				>
					CardFullCoverage (Full Coverage)
				</button>
			</div>

			{/* Component Display */}
			<div className="text-center">
				<h2 className="text-white text-2xl font-bold mb-4">
					{getComponentTitle()}
				</h2>
				{renderComponent()}
			</div>
		</div>
	);
};
