import React from "react";
import { Icon } from "../core/Icon";
import { Spinner } from "../core/Spinner";
import "./ToolCall.scss";

export interface ToolCallProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "style"> {
	/** The root element */
	ref?: React.Ref<HTMLDivElement>;
	/** Tool name, e.g. "web_search" */
	name?: string;
	/**
	 * "thinking" is a muted line with a hollow mark and no ground. Its label comes from `status` and
	 * `duration`, and it opens to `output` as prose.
	 */
	kind?: "tool" | "thinking";
	status?: "running" | "done" | "error";
	/** Milliseconds, or a ready string ("1.2s"). A thinking row words it: "Thought for 12 seconds" */
	duration?: number | string;
	/** One line after the name, e.g. the query */
	summary?: React.ReactNode;
	/** Strings print as-is; objects as JSON */
	input?: unknown;
	/** As `input`. On a thinking row it is the reasoning: sans prose, a blank line starts a paragraph */
	output?: unknown;
	/**
	 * A control that belongs to the row, usually a small ghost Button ("Open"). It sits at the row's
	 * end, outside the toggle, and stays visible when the row is folded.
	 */
	action?: React.ReactNode;
	/** Extra detail inside the open panel */
	children?: React.ReactNode;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	className?: string;
	style?: React.CSSProperties;
}

const fmtDuration = (d: number | string | undefined) => {
	if (d == null || d === "") return null;
	if (typeof d === "string") return d;
	return d < 1000 ? `${Math.round(d)}ms` : `${(d / 1000).toFixed(d < 10000 ? 1 : 0)}s`;
};

/** A thinking pass's duration in words: seconds, or minutes from one minute up. */
const spokenDuration = (d: number | string | undefined) => {
	if (d == null || d === "") return null;
	if (typeof d === "string") return d;
	const seconds = Math.max(1, Math.round(d / 1000));
	if (seconds < 60) return seconds === 1 ? "1 second" : `${seconds} seconds`;
	const minutes = Math.round(seconds / 60);
	return minutes === 1 ? "1 minute" : `${minutes} minutes`;
};

const thinkingLabel = (status: string, duration: number | string | undefined) => {
	if (status === "running") return "Thinking";
	const spoken = status === "done" ? spokenDuration(duration) : null;
	return spoken ? `Thought for ${spoken}` : "Thought";
};

const STATUS_TEXT: Record<string, string> = { running: "running", done: "done", error: "failed" };

/**
 * A step Claude took inside a reply, folded to one line. A tool call shows what it was, its state and
 * how long it took; open it to see the exact input and output in mono. Nothing hides behind a
 * spinner. `action` adds a control at the row's end, such as a Button that opens the result.
 *
 * `kind="thinking"` is a quieter row with no ground, so it stays behind the answer: "Thinking" while
 * it runs, then "Thought for 12 seconds". It opens to the reasoning as muted prose.
 */
export function ToolCall({
	name,
	kind = "tool",
	status = "done",
	duration,
	summary,
	input,
	output,
	action,
	children,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	className,
	...rest
}: ToolCallProps) {
	const [inner, setInner] = React.useState(defaultOpen);
	const open = openProp ?? inner;
	const uid = React.useId();
	const toggle = () => {
		const next = !open;
		if (openProp === undefined) setInner(next);
		onOpenChange?.(next);
	};
	const thinking = kind === "thinking";
	const time = fmtDuration(duration);
	const hasDetail = input != null || output != null || children != null;
	const text = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v, null, 2));
	const verb = thinking ? thinkingLabel(status, duration) : name;
	// A thinking row's label already says its state and time; only a failure needs more.
	const meta = status === "error" ? "Failed" : thinking ? null : time;
	const spoken = thinking && status !== "error" ? null : `, ${STATUS_TEXT[status]}`;

	const cls = [
		"q-tool-call",
		`q-tool-call--${status}`,
		thinking && "q-tool-call--thinking",
		className,
	]
		.filter(Boolean)
		.join(" ");
	return (
		<div {...rest} className={cls}>
			<div className="q-tool-call__row">
				<button
					type="button"
					className="q-tool-call__header"
					aria-expanded={hasDetail ? open : undefined}
					aria-controls={hasDetail ? `${uid}p` : undefined}
					disabled={!hasDetail}
					onClick={toggle}
				>
					<span aria-hidden="true" className="q-tool-call__state">
						{status === "running" ? (
							<Spinner size={12} tone="muted" label={null} />
						) : (
							<span className="q-tool-call__dot" />
						)}
					</span>
					<span className="q-tool-call__name">{verb}</span>
					{summary && <span className="q-tool-call__summary">{summary}</span>}
					{spoken && <span className="q-sr-only">{spoken}</span>}
					{meta != null && <span className="q-tool-call__meta">{meta}</span>}
					{hasDetail && <Icon name="chevron-right" size="sm" className="q-tool-call__chevron" />}
				</button>
				{action != null && action !== false && <div className="q-tool-call__action">{action}</div>}
			</div>
			{hasDetail && (
				<div
					id={`${uid}p`}
					role="region"
					aria-label={thinking ? "Reasoning" : `${verb} details`}
					inert={!open}
					className="q-collapse"
					data-open={open}
				>
					<div className="q-collapse-inner">
						<div className="q-tool-call__detail">
							{input != null && (
								<div className="q-tool-call__block">
									<span className="q-tool-call__label">Input</span>
									<pre className="q-tool-call__code">{text(input)}</pre>
								</div>
							)}
							{output != null &&
								(thinking ? (
									<div className="q-tool-call__prose">
										{text(output)
											.split(/\n\s*\n/)
											.filter((p) => p.trim())
											.map((p, i) => (
												<p key={i}>{p.trim()}</p>
											))}
									</div>
								) : (
									<div className="q-tool-call__block">
										<span className="q-tool-call__label">
											{status === "error" ? "Error" : "Output"}
										</span>
										<pre className="q-tool-call__code">{text(output)}</pre>
									</div>
								))}
							{children}
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
