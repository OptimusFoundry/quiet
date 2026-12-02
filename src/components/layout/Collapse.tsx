import React from "react";
import { usePresence } from "../../a11y/hooks";
import "./Collapse.scss";

export interface CollapseProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "className" | "style"> {
	/** The outer element: the one that takes `id` and the rest props. */
	ref?: React.Ref<HTMLDivElement>;
	/** Expanded while true. */
	open: boolean;
	children?: React.ReactNode;
	className?: string;
	style?: React.CSSProperties;
}

/**
 * Expands and collapses its children by height, without measuring them. While closed the content
 * is `inert`, and it unmounts when the collapse finishes (`--q-dur-expand`). Give it an `id` and
 * point the trigger's `aria-controls` at it; the trigger owns `aria-expanded`.
 * @startingPoint section="Layout" subtitle="Height expand and collapse" viewport="700x260"
 */
export function Collapse({ open, children, className, style, ref, ...rest }: CollapseProps) {
	const { mounted } = usePresence(open, "--q-dur-expand");
	// The collapse shows what was there when it closed, even if the parent now passes nothing.
	const last = React.useRef(children);
	if (open) last.current = children;
	return (
		<div
			{...rest}
			ref={ref}
			className={["q-collapse", className].filter(Boolean).join(" ")}
			style={style}
			data-open={open}
		>
			<div className="q-collapse-inner" inert={!open}>
				{open ? children : mounted ? last.current : null}
			</div>
		</div>
	);
}
