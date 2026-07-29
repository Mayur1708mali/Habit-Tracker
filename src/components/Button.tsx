import type { ReactNode } from "react";

type ButtonProps = {
	children: ReactNode;
};

function Button({ children }: ButtonProps) {
	return (
		<button className="bg-violet-600 hover:bg-violet-500 transition-colors rounded px-3 py1 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed">
			{children}
		</button>
	);
}

export default Button;
