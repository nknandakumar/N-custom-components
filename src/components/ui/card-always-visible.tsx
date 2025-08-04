"use client";

import { useMotionValue, motion, useMotionTemplate } from "motion/react";
import React, { MouseEvent as ReactMouseEvent } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { cn } from "@/lib/utils";

export const CardAlwaysVisible = ({
	children,
	radius = 350,
	color = "#262626",
	className,
	...props
}: {
	radius?: number;
	color?: string;
	children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);

	function handleMouseMove({
		currentTarget,
		clientX,
		clientY,
	}: ReactMouseEvent<HTMLDivElement>) {
		const { left, top } = currentTarget.getBoundingClientRect();

		mouseX.set(clientX - left);
		mouseY.set(clientY - top);
	}

	return (
		<div
			className={cn(
				"group/spotlight p-10 rounded-md relative border border-neutral-800 bg-black dark:border-neutral-800",
				className
			)}
			onMouseMove={handleMouseMove}
			{...props}
		>
			{/* Always visible spotlight effect */}
			<motion.div
				className="pointer-events-none absolute z-0 -inset-px rounded-md opacity-100 transition duration-300"
				style={{
					backgroundColor: color,
					maskImage: useMotionTemplate`
            radial-gradient(
              ${radius}px circle at ${mouseX}px ${mouseY}px,
              white,
              transparent 80%
            )
          `,
				}}
			>
				{/* Always visible canvas effect - full coverage */}
				<div className="absolute inset-0 w-full h-full">
					<CanvasRevealEffect
						animationSpeed={5}
						containerClassName="bg-transparent absolute inset-0 pointer-events-none w-full h-full"
						colors={[
							[59, 130, 246],
							[139, 92, 246],
						]}
						dotSize={3}
					/>
				</div>
			</motion.div>
			{children}
		</div>
	);
};
