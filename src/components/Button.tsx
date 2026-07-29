import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import z from "zod";

const VariantSchema = z.literal(["primary", "secondary", "ghost-destructive"]);

type Variant = z.infer<typeof VariantSchema>;

type ButtonProps = {
	variant?: Variant;
} & ComponentProps<"button">;

function Button({ variant = "primary", className, ...props }: ButtonProps) {
	return (
		<button
			{...props}
			className={twMerge(
				"transition-colors rounded px-3 py1 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed",
				getVariantStyles(variant),
				className,
			)}
		/>
	);
}

function getVariantStyles(variant: Variant) {
	switch (variant) {
		case "primary":
			return "bg-violet-600 hover:bg-violet-500";
		case "secondary":
			return "bg-zinc-700 hover:bg-zinc-600 text-zinc-400";
		case "ghost-destructive":
			return "hover:bg-red-800 text-red-800 hover:text-red-200";
		default:
			throw new Error(`Invalid Variant: ${variant satisfies never}`);
	}
}

export default Button;
