import type React from "react";
import "./ChatProse.scss";

export interface ChatProseProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "className" | "style"> {
	/** The rendered wrapper element. */
	ref?: React.Ref<HTMLElement>;
	/** The wrapper element. Default `div` */
	as?: keyof React.JSX.IntrinsicElements;
	/** Plain HTML from your markdown renderer; quiet components (CodeBlock, ToolCall) may sit among it */
	children?: React.ReactNode;
	className?: string;
	style?: React.CSSProperties;
}

/**
 * Typography for rendered markdown in a message. Wrap the plain HTML your markdown renderer makes
 * (headings, paragraphs, lists and task lists, quotes, links, inline code, `pre`, tables, rules,
 * images) and it reads like the rest of a reply: body type, headings stepped down for a chat column,
 * links in the accent, wide tables and code scrolling inside themselves. quiet ships no parser: keep
 * yours. A quiet component among the HTML, such as `CodeBlock`, keeps its own styles.
 */
export function ChatProse({ as, className, children, ...rest }: ChatProseProps) {
	const Tag = (as || "div") as React.ElementType;
	return (
		<Tag className={["q-chat-prose", className].filter(Boolean).join(" ")} {...rest}>
			{children}
		</Tag>
	);
}
