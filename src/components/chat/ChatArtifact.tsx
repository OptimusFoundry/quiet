import type React from "react";
import { useLinkElement } from "../../lib/link";
import { Button } from "../core/Button";
import { fileKind } from "./chat-utils";
import "./ChatArtifact.scss";

export interface ChatArtifactProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "className" | "style"> {
	/** The root: the `<button>` or `<a>` of an openable card, otherwise the wrapper `<div>`. */
	ref?: React.Ref<HTMLElement>;
	/** The artifact's name, e.g. "q3-pipeline.xlsx". One line; a long name truncates */
	name: string;
	/** Under the name: kind and version, e.g. "Spreadsheet · v3" */
	meta?: React.ReactNode;
	/** Your own preview (an `<img>`, a rendered thumbnail). It fills the frame. Default: a tile with `kind` */
	thumbnail?: React.ReactNode;
	/** Tile label when there is no `thumbnail` ("XLSX"). Default: read from the name's extension */
	kind?: string;
	/** row: one artifact under a turn, with an Open action at the end. card: one of several; the whole card opens it */
	variant?: "row" | "card";
	/** Opens the artifact, e.g. in the third pane */
	onOpen?: () => void;
	/** Makes the Open action (row) or the card a link; in-app paths go through `QuietRoot linkComponent` */
	href?: string;
	/** This artifact is the one open in the pane (`aria-current` on the control) */
	current?: boolean;
	/** The row's action label. Default "Open" */
	openLabel?: string;
	className?: string;
	style?: React.CSSProperties;
}

/**
 * Something a turn produced (a sheet, a document, a chart), shown under the reply that made it.
 * `row` is for a single artifact: thumbnail, name, meta and an Open action. `card` is for several
 * side by side: the whole card is the control. Pass your own `thumbnail`; without one a tile shows
 * the kind. `current` marks the artifact that is open in the pane.
 */
export function ChatArtifact({
	name,
	meta,
	thumbnail,
	kind,
	variant = "row",
	onOpen,
	href,
	current = false,
	openLabel = "Open",
	className,
	...rest
}: ChatArtifactProps) {
	const A = useLinkElement(href);
	const card = variant === "card";
	const openable = Boolean(onOpen || href);
	const cls = ["q-chat-artifact", `q-chat-artifact--${card ? "card" : "row"}`, className]
		.filter(Boolean)
		.join(" ");
	const body = (
		<>
			<span className="q-chat-artifact__thumb">
				{thumbnail ?? (
					<span aria-hidden="true" className="q-chat-artifact__tile">
						{kind ?? fileKind(name)}
					</span>
				)}
			</span>
			<span className="q-chat-artifact__text">
				<span className="q-chat-artifact__title">
					<span className="q-chat-artifact__name">{name}</span>
					{current && <span aria-hidden="true" className="q-chat-artifact__dot" />}
				</span>
				{meta != null && <span className="q-chat-artifact__meta">{meta}</span>}
			</span>
		</>
	);
	const isCurrent = current ? "true" : undefined;

	if (card && href) {
		return (
			<A
				{...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
				href={href}
				className={cls}
				aria-current={isCurrent}
				onClick={onOpen}
			>
				{body}
			</A>
		);
	}
	if (card && onOpen) {
		return (
			<button
				type="button"
				{...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
				className={cls}
				aria-current={isCurrent}
				onClick={onOpen}
			>
				{body}
			</button>
		);
	}
	return (
		<div
			role="group"
			aria-label={name}
			{...(rest as React.HTMLAttributes<HTMLDivElement>)}
			className={cls}
			aria-current={openable ? undefined : isCurrent}
		>
			{body}
			{openable && (
				<Button
					variant="secondary"
					size="sm"
					className="q-chat-artifact__open"
					href={href}
					onClick={onOpen}
					aria-label={`${openLabel} ${name}`}
					aria-current={isCurrent}
				>
					{openLabel}
				</Button>
			)}
		</div>
	);
}
