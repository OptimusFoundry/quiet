import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ChatMessage } from "../../../components/chat/ChatMessage";
import { type ChatSubagent, ChatSubagents } from "../../../components/chat/ChatSubagents";
import { ToolCall } from "../../../components/chat/ToolCall";
import { Button } from "../../../components/core/Button";
import { Column, Note, Row } from "../Story";
import "./ChatSubagents.scss";

const AGENTS: ChatSubagent[] = [
	{
		id: "a1",
		title: "Group this week's bounces by receiving domain",
		type: "log-reader",
		status: "completed",
		meta: "41s",
	},
	{
		id: "a2",
		title: "Check SPF, DKIM and DMARC for mail.sjocamp.example",
		type: "dns-auditor",
		status: "running",
		meta: "38s",
	},
	{
		id: "a3",
		title: "Compare the sender score with last month",
		type: "reputation-check",
		status: "waiting",
	},
];

const EVERY_STATUS: ChatSubagent[] = [
	{ id: "s1", title: "Read the bounce log", type: "log-reader", status: "completed", meta: "41s" },
	{ id: "s2", title: "Audit the DNS records", type: "dns-auditor", status: "running", meta: "38s" },
	{ id: "s3", title: "Compare the sender score", type: "reputation-check", status: "waiting" },
	{
		id: "s4",
		title: "Fetch the postmaster notice",
		type: "web-reader",
		status: "failed",
		meta: "12s",
	},
	{
		id: "s5",
		title: "Draft the record change",
		type: "general-purpose · Docker",
		status: "interrupted",
		meta: "2m",
	},
];

const SUMMARY = "Find why northwind.example rejects Beta · EU";

const meta = {
	title: "Components/Chat/ChatSubagents",
	component: ChatSubagents,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: {
		agents: AGENTS,
		label: "Subagents",
		summary: SUMMARY,
		variant: "inline",
		onOpen: () => {},
	},
	argTypes: {
		summary: { control: "text" },
		open: { control: false },
		onOpen: { control: false },
		onOpenChange: { control: false },
	},
	decorators: [
		(Story) => (
			<Column wide>
				<Story />
			</Column>
		),
	],
} satisfies Meta<typeof ChatSubagents>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Statuses: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Every status. A finished subagent shows only its duration; the others are also said in words, so the dot is never the only signal. Running is the one accent mark.",
			},
		},
	},
	args: { agents: EVERY_STATUS, summary: "Every status a subagent can have" },
};

export const StatusBadges: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'`statusDisplay="badge"`: no dot. Every row, a completed one too, shows its status as a small `Badge` before the duration. Waiting is neutral; interrupted is the warning.',
			},
		},
	},
	args: {
		agents: EVERY_STATUS,
		summary: "Every status a subagent can have",
		statusDisplay: "badge",
	},
};

function Opening() {
	const [current, setCurrent] = useState<string | null>("a1");
	return (
		<Column wide>
			<ChatMessage from="assistant" name="Claude" showCopy={false}>
				<p>
					I'll find the cause before I change anything. Three subagents now check it in parallel.
				</p>
				<ToolCall
					name="query_database"
					status="done"
					duration={640}
					summary="sends · Beta · EU · last 7 days"
					input={{ table: "sends", campaign: "Beta · EU", range: "7d" }}
					output="3,609 sends · 231 bounced"
				/>
				<ChatSubagents agents={AGENTS} summary={SUMMARY} current={current} onOpen={setCurrent} />
				<p>The log reader is back: one domain accounts for almost every bounce.</p>
			</ChatMessage>
			<Note>{`current = ${current}: a row opens that subagent's transcript in the pane; it does not expand.`}</Note>
		</Column>
	);
}

export const InMessage: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Inside a reply, next to a `ToolCall`: the same ground, radius and row height. `current` marks the subagent whose transcript is open.",
			},
		},
	},
	render: () => <Opening />,
};

const WITH_LONG_TITLE: ChatSubagent[] = [
	{
		id: "s0",
		title: "Produce German telephone (Buchstabiertafel) alphabet",
		type: "general-purpose",
		status: "completed",
	},
	...EVERY_STATUS,
];

function Pane({
	statusDisplay,
	agents = EVERY_STATUS,
	ago = "2m ago",
}: {
	statusDisplay?: "dot" | "badge";
	agents?: ChatSubagent[];
	ago?: string;
}) {
	const [current, setCurrent] = useState<string | null>("s2");
	return (
		<div className="q-sb-chat-subagents__pane">
			<h3 className="q-sb-chat-subagents__pane-title">Subagents</h3>
			<ChatSubagents
				variant="list"
				statusDisplay={statusDisplay}
				agents={agents.map((a) => ({
					...a,
					meta: a.status === "waiting" ? undefined : ago,
				}))}
				current={current}
				onOpen={setCurrent}
			/>
		</div>
	);
}

export const List: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'`variant="list"`: bare, roomier rows for the third pane (360 wide). The title wraps and the type sits under it in mono.',
			},
		},
	},
	render: () => <Pane />,
};

export const ListStatusBadges: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'The pane list with `statusDisplay="badge"`: each row is stacked. The badge and the time take the first line, the title wraps on its own line at the full width, and the type sits under it.',
			},
		},
	},
	render: () => <Pane statusDisplay="badge" agents={WITH_LONG_TITLE} ago="32 minutes ago" />,
};

export const Static: Story = {
	parameters: {
		docs: { description: { story: "Without `onOpen` the rows are plain text, not buttons." } },
	},
	args: { onOpen: undefined },
};

function Controlled() {
	const [open, setOpen] = useState(false);
	return (
		<Column wide>
			<Row>
				<Button size="sm" variant="secondary" onClick={() => setOpen((o) => !o)}>
					{open ? "Collapse" : "Expand"} from outside
				</Button>
			</Row>
			<ChatSubagents
				agents={AGENTS}
				summary={SUMMARY}
				open={open}
				onOpenChange={setOpen}
				onOpen={() => {}}
			/>
			<Note>{`open = ${open}. Folded, the header carries the running mark.`}</Note>
		</Column>
	);
}

export const ControlledOpen: Story = { render: () => <Controlled /> };

export const LongText: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"At 390 wide a long title truncates and the type gives way first; the status and time stay.",
			},
		},
	},
	render: () => (
		<Column>
			<ChatSubagents
				agents={[
					{
						id: "l1",
						title:
							"Group every bounce of the last thirty days by receiving domain and by rejection code",
						type: "log-reader · Docker",
						status: "running",
						meta: "1m 12s",
					},
					{ id: "l2", title: "Check DNS", type: "dns-auditor", status: "completed", meta: "9s" },
				]}
				summary="Find why northwind.example rejects every send to the Beta · EU list since Monday"
				onOpen={() => {}}
			/>
		</Column>
	),
};
