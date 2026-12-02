import React from "react";
import { usePresence } from "../../a11y/hooks";
import "./Presence.scss";

/** The enter/exit animations in quiet's motion utilities (`q-anim-*`). */
export type PresenceAnim = "fade" | "rise" | "drop" | "scale" | "slide-right" | "slide-left";

export interface PresenceProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "className" | "style"> {
	/** The rendered element. */
	ref?: React.Ref<HTMLElement>;
	/** Shown while true. After it turns false, the element stays for the exit, then unmounts. */
	open: boolean;
	/**
	 * The enter/exit animation. `"none"` adds no animation class: the element still carries
	 * `data-state` and stays for the exit duration, so your own class can animate it.
	 */
	anim?: PresenceAnim | "none";
	/** Animate the enter on first mount too. Default true */
	appear?: boolean;
	/** The element to render. Use `"span"` inside text. Default `"div"` */
	as?: "div" | "span";
	children?: React.ReactNode;
	className?: string;
	style?: React.CSSProperties;
}

/**
 * Shows its children while `open`, and keeps them mounted while they animate out. While closing,
 * the element is `inert` and hidden from assistive technology, and shows the last children it had
 * while open. The exit takes `--q-dur-exit`; reduced motion removes it at once.
 * @startingPoint section="Layout" subtitle="Enter and exit animation" viewport="700x200"
 */
export function Presence({
	open,
	anim = "fade",
	appear = true,
	as = "div",
	children,
	className,
	style,
	ref,
	...rest
}: PresenceProps) {
	const presence = usePresence(open, "--q-dur-exit");
	// Whether `open` has changed since mount: with appear={false}, the first enter doesn't animate.
	const first = React.useRef(open);
	const changed = React.useRef(false);
	if (open !== first.current) changed.current = true;
	// The exit shows what was there when it closed, even if the parent now passes nothing.
	const last = React.useRef(children);
	if (open) last.current = children;

	// Derived from `open`, not the hook's state: no frame at the old state before the effect runs.
	if (!open && !presence.mounted) return null;
	const closing = !open;
	const Tag = as as "div";
	const cls = [anim !== "none" && `q-anim-${anim}`, className].filter(Boolean).join(" ");
	return (
		<Tag
			{...rest}
			ref={ref as React.Ref<HTMLDivElement>}
			className={cls || undefined}
			style={style}
			data-state={appear || changed.current ? (closing ? "closing" : "open") : undefined}
			inert={closing}
			aria-hidden={closing ? true : rest["aria-hidden"]}
		>
			{open ? children : last.current}
		</Tag>
	);
}
