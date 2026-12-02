import React from "react";
import "./Swap.scss";

export interface SwapProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "className" | "style"> {
	/** The rendered element. It is a new element after each swap. */
	ref?: React.Ref<HTMLElement>;
	/** Identifies the content. When it changes, the new content fades in. */
	swapKey: React.Key;
	/** Fade in on first mount too. Default false */
	appear?: boolean;
	/** The element to render. Use `"span"` inside text. Default `"div"` */
	as?: "div" | "span";
	children?: React.ReactNode;
	className?: string;
	style?: React.CSSProperties;
}

/**
 * Fades its content in when `swapKey` changes: a status that updates, a detail view that follows a
 * selection. The old content leaves at once, and the first mount doesn't animate unless `appear`.
 * State inside the children resets on a swap, because the element remounts.
 * @startingPoint section="Layout" subtitle="Fade in changed content" viewport="700x200"
 */
export function Swap({
	swapKey,
	appear = false,
	as = "div",
	children,
	className,
	style,
	ref,
	...rest
}: SwapProps) {
	const first = React.useRef(swapKey);
	const changed = React.useRef(false);
	if (swapKey !== first.current) changed.current = true;
	const Tag = as as "div";
	return (
		<Tag
			{...rest}
			key={swapKey}
			ref={ref as React.Ref<HTMLDivElement>}
			className={["q-anim-fade", className].filter(Boolean).join(" ")}
			style={style}
			data-state={appear || changed.current ? "open" : undefined}
		>
			{children}
		</Tag>
	);
}
