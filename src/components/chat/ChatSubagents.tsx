import React from "react";
import { Icon } from "../core/Icon";
import "./ChatSubagents.scss";

export type ChatSubagentStatus = "waiting" | "running" | "completed" | "failed" | "interrupted";

export interface ChatSubagent {
	/** Passed to `onOpen` and matched against `current` */
	id: string;
	/** What the subagent was asked to do, or its name */
	title: string;
	/** The agent type, set in mono, e.g. "log-reader · Docker" */
	type?: React.ReactNode;
	status: ChatSubagentStatus;
	/** The row's end: a duration or a time ago */
	meta?: React.ReactNode;
}

export interface ChatSubagentsProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onToggle"> {
	ref?: React.Ref<HTMLDivElement>;
	/** The subagents a turn started, in the order they started */
	agents: ChatSubagent[];
	/** The header's name in `inline`, and the list's accessible name in both variants */
	label?: string;
	/** One line after the label, e.g. the goal the subagents share. `inline` only */
	summary?: React.ReactNode;
	/** Makes each row a button; called with the subagent's id, e.g. to open its transcript in a pane */
	onOpen?: (id: string) => void;
	/** The id whose transcript is open: that row gets `aria-current="true"` */
	current?: string | null;
	/** `inline`: a folding block inside a message. `list`: bare, roomier rows for a pane */
	variant?: "inline" | "list";
	/** Controlled open state of the `inline` block */
	open?: boolean;
	/** Uncontrolled starting state of the `inline` block */
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** The word shown and read for each status; override to translate */
	statusLabels?: Partial<Record<ChatSubagentStatus, string>>;
	className?: string;
	style?: React.CSSProperties;
}

const STATUS_LABELS: Record<ChatSubagentStatus, string> = {
	waiting: "Waiting",
	running: "Running",
	completed: "Completed",
	failed: "Failed",
	interrupted: "Interrupted",
};

/**
 * The subagents a turn started: one compact row each, with a status dot, a title, the agent type and
 * a duration. Inside a message it is a ToolCall-shaped block that folds; in a pane, `variant="list"`
 * shows the same rows bare. A row does not expand: with `onOpen` it is a button that opens the
 * subagent's transcript elsewhere, and `current` marks the one that is open. The only accent mark is
 * a subagent that is running.
 */
export function ChatSubagents({
	agents,
	label = "Subagents",
	summary,
	onOpen,
	current,
	variant = "inline",
	open: openProp,
	defaultOpen = true,
	onOpenChange,
	statusLabels,
	className,
	ref,
	...rest
}: ChatSubagentsProps) {
	const [inner, setInner] = React.useState(defaultOpen);
	const open = openProp ?? inner;
	const uid = React.useId();
	const toggle = () => {
		const next = !open;
		if (openProp === undefined) setInner(next);
		onOpenChange?.(next);
	};
	const words = { ...STATUS_LABELS, ...statusLabels };
	const inline = variant !== "list";
	const completed = agents.filter((a) => a.status === "completed").length;
	const running = agents.some((a) => a.status === "running");

	const list = (
		<ul className="q-chat-subagents__list" aria-label={label}>
			{agents.map((agent) => {
				const word = words[agent.status];
				// A finished subagent shows only its duration; every other state is also said in words,
				// so the dot's colour is never the only signal.
				const showWord = agent.status !== "completed";
				const body = (
					<>
						<span aria-hidden="true" className="q-chat-subagents__marker">
							<span className="q-chat-subagents__dot" />
						</span>
						<span className="q-chat-subagents__text">
							<span className="q-chat-subagents__title">{agent.title}</span>
							{agent.type != null && agent.type !== "" && (
								<span className="q-chat-subagents__type">{agent.type}</span>
							)}
						</span>
						<span className="q-chat-subagents__meta">
							{showWord ? word : <span className="q-sr-only">{word}</span>}
							{showWord && agent.meta != null && <span aria-hidden="true"> · </span>}
							{agent.meta}
						</span>
					</>
				);
				const isCurrent = current != null && current === agent.id;
				return (
					<li
						key={agent.id}
						className={`q-chat-subagents__item q-chat-subagents__item--${agent.status}`}
					>
						{onOpen ? (
							<button
								type="button"
								className="q-chat-subagents__row"
								aria-label={`${agent.title}, ${word}`}
								aria-current={isCurrent ? "true" : undefined}
								onClick={() => onOpen(agent.id)}
							>
								{body}
							</button>
						) : (
							<div className="q-chat-subagents__row" aria-current={isCurrent ? "true" : undefined}>
								{body}
							</div>
						)}
					</li>
				);
			})}
		</ul>
	);

	const cls = [
		"q-chat-subagents",
		`q-chat-subagents--${inline ? "inline" : "list"}`,
		running && "q-chat-subagents--running",
		className,
	]
		.filter(Boolean)
		.join(" ");

	if (!inline) {
		return (
			<div ref={ref} {...rest} className={cls}>
				{list}
			</div>
		);
	}
	const hasAgents = agents.length > 0;
	return (
		<div ref={ref} {...rest} className={cls}>
			<button
				type="button"
				className="q-chat-subagents__header"
				aria-expanded={hasAgents ? open : undefined}
				aria-controls={hasAgents ? `${uid}l` : undefined}
				disabled={!hasAgents}
				onClick={toggle}
			>
				<span aria-hidden="true" className="q-chat-subagents__marker">
					<span className="q-chat-subagents__dot" />
				</span>
				<span className="q-chat-subagents__label">{label}</span>
				{summary != null && <span className="q-chat-subagents__summary">{summary}</span>}
				{hasAgents && (
					<span className="q-chat-subagents__count">
						{`${completed} of ${agents.length}`}
						<span className="q-sr-only"> completed</span>
					</span>
				)}
				{hasAgents && <Icon name="chevron-right" size="sm" className="q-chat-subagents__chevron" />}
			</button>
			{hasAgents && (
				<div id={`${uid}l`} inert={!open} className="q-collapse" data-open={open}>
					<div className="q-collapse-inner">{list}</div>
				</div>
			)}
		</div>
	);
}
