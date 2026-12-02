import React from "react";
import { useLinkElement } from "../../lib/link";
import { Icon } from "../core/Icon";
import "./ChatSources.scss";

export interface ChatSource {
	/** What the source is called: a page title, a query, a file */
	title: string;
	/** Makes the source a link. Without it the source is static */
	href?: string;
	/** A short label after the title, e.g. "Web", "Query", "Log" */
	kind?: string;
	/** An element id, so a `ChatCitation` can jump here with `href="#id"` */
	id?: string;
	/** Opens in a new tab with the external mark. Defaults to true for an `http(s)://` or `//` href */
	external?: boolean;
}

export interface ChatSourcesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
	ref?: React.Ref<HTMLDivElement>;
	/** The sources a reply cites, in citation order: the first is number 1 */
	sources: ChatSource[];
	/** The word before the row, and the list's accessible name */
	label?: string;
	className?: string;
	style?: React.CSSProperties;
}

const ABSOLUTE_HREF = /^(?:https?:)?\/\//i;

function Source({ source, index }: { source: ChatSource; index: number }) {
	const { title, href, kind, id } = source;
	const external = source.external ?? (href != null && ABSOLUTE_HREF.test(href));
	const A = useLinkElement(href, external);
	const body = (
		<>
			<span className="q-chat-sources__number">{index}</span>
			<span className="q-chat-sources__title">{title}</span>
			{kind && <span className="q-chat-sources__kind">{kind}</span>}
			{href != null && external && (
				<>
					<Icon name="external" size="sm" className="q-chat-sources__icon" />
					<span className="q-sr-only"> (opens in new tab)</span>
				</>
			)}
		</>
	);
	if (href == null) {
		return (
			<span id={id} className="q-chat-sources__item" title={title}>
				{body}
			</span>
		);
	}
	return (
		<A
			id={id}
			href={href}
			className="q-chat-sources__item"
			title={title}
			target={external ? "_blank" : undefined}
			rel={external ? "noopener noreferrer" : undefined}
		>
			{body}
		</A>
	);
}

/**
 * The sources a reply cites, as one compact numbered row under the message. A source with `href` is
 * a link, and an external one opens in a new tab; one without is static. Many sources wrap to more
 * lines and a long title truncates. Number the claims in the text with `ChatCitation`.
 */
export function ChatSources({
	sources,
	label = "Sources",
	className,
	ref,
	...rest
}: ChatSourcesProps) {
	const uid = React.useId();
	if (sources.length === 0) return null;
	return (
		<div ref={ref} {...rest} className={["q-chat-sources", className].filter(Boolean).join(" ")}>
			<span className="q-chat-sources__label" id={`${uid}l`}>
				{label}
			</span>
			<ol className="q-chat-sources__list" aria-labelledby={`${uid}l`}>
				{sources.map((source, i) => (
					<li key={source.id ?? `${i}-${source.title}`} className="q-chat-sources__entry">
						<Source source={source} index={i + 1} />
					</li>
				))}
			</ol>
		</div>
	);
}

export interface ChatCitationProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "onClick"> {
	ref?: React.Ref<HTMLElement>;
	/** The number of the source it points at, counted from 1 */
	index: number;
	/** Jumps to the source, e.g. `#source-2` for a `ChatSources` entry with that `id` */
	href?: string;
	/** Called on click or Enter/Space. Without `href` the marker is a button */
	onClick?: (event: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>) => void;
	/** The accessible name; defaults to "Source 2" for `index={2}` */
	label?: string;
	className?: string;
	style?: React.CSSProperties;
}

/**
 * The small numbered marker after a claim, pointing at an entry in `ChatSources`. Put it right after
 * the word it supports, with no space: it is plain inline text, so it stays on that word's line and
 * never changes the line height. With `href` it is a link, with only `onClick` a button, with
 * neither a static mark.
 */
export function ChatCitation({
	index,
	href,
	onClick,
	label,
	className,
	ref,
	onKeyDown,
	...rest
}: ChatCitationProps) {
	const A = useLinkElement(href);
	const name = label ?? `Source ${index}`;
	const cls = ["q-chat-citation", className].filter(Boolean).join(" ");
	if (href != null) {
		return (
			<A
				ref={ref as React.Ref<HTMLAnchorElement>}
				{...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
				onKeyDown={onKeyDown}
				href={href}
				className={cls}
				aria-label={name}
				onClick={onClick}
			>
				{index}
			</A>
		);
	}
	if (onClick) {
		// A span, not a <button>: a button is an atomic box, which a line may break in front of.
		return (
			<span
				ref={ref}
				{...rest}
				role="button"
				tabIndex={0}
				className={cls}
				aria-label={name}
				onClick={onClick}
				onKeyDown={(event) => {
					onKeyDown?.(event);
					if (event.defaultPrevented) return;
					if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						onClick(event);
					}
				}}
			>
				{index}
			</span>
		);
	}
	return (
		<span ref={ref} {...rest} onKeyDown={onKeyDown} className={cls}>
			<span aria-hidden="true">{index}</span>
			<span className="q-sr-only">{name}</span>
		</span>
	);
}
