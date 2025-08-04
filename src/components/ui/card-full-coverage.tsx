"use client";

import React from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { cn } from "@/lib/utils";

export const CardFullCoverage = ({
	children,
	className,
	...props
}: {
	children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
	return (
		<div
			className={cn(
				"p-10 rounded-md relative border border-neutral-800 bg-black dark:border-neutral-800 overflow-hidden",
				className
			)}
			{...props}
		>
			{/* Full coverage canvas effect - no mask constraints */}
			<div className="absolute inset-0 w-full h-full">
				<CanvasRevealEffect
					animationSpeed={5}
					containerClassName="bg-transparent absolute inset-0 pointer-events-none w-full h-full"
					colors={[
						[255, 0, 0], // Red
						[255, 165, 0],//orange
					]}
					dotSize={3}
				/>
			</div>

			{/* Content overlay */}
			<div className="relative z-10">{children}</div>
		</div>
	);
};
