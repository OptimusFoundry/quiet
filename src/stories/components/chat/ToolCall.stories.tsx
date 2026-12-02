import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ChatMessage } from "../../../components/chat/ChatMessage";
import { ToolCall } from "../../../components/chat/ToolCall";
import { Button } from "../../../components/core/Button";
import { Column, Note, Row } from "../Story";

const meta = {
	title: "Components/Chat/ToolCall",
	component: ToolCall,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: {
		name: "query_database",
		kind: "tool",
		status: "done",
		duration: 840,
		summary: "runs · last 7 days",
		input: { table: "runs", range: "7d" },
		output: "7 rows · 412 runs",
	},
	argTypes: {
		summary: { control: "text" },
		children: { control: false },
		action: { control: false },
		onOpenChange: { control: false },
	},
	decorators: [
		(Story) => (
			<Column wide>
				<Story />
			</Column>
		),
	],
} satisfies Meta<typeof ToolCall>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
	parameters: {
		docs: {
			description: {
				story: "Running, done, failed, and a thinking pass. Open one for its input and output.",
			},
		},
	},
	render: () => (
		<Column wide>
			<ToolCall name="web_search" status="running" summary="self-hosted runner queue limits" />
			<ToolCall
				name="query_database"
				status="done"
				duration={840}
				summary="runs · last 7 days"
				input={{ table: "runs", range: "7d" }}
				output="7 rows · 412 runs"
			/>
			<ToolCall
				name="send_email"
				status="error"
				duration={2100}
				summary="to 3 workspace owners"
				input={{ to: ["ada", "leo", "mira"], template: "runner-paused" }}
				output="SMTP 421: try again later"
			/>
			<ToolCall
				kind="thinking"
				status="done"
				duration={3400}
				output="The second draft is shorter and keeps the one change that matters; the first buries it in the third sentence."
			/>
		</Column>
	),
};

export const Open: Story = {
	parameters: { docs: { description: { story: "`defaultOpen`: input and output in mono." } } },
	args: { defaultOpen: true },
};

export const Failed: Story = {
	args: {
		name: "approve_invoice",
		status: "error",
		duration: 1200,
		summary: "INV-2041 · $3,180",
		input: { invoice: "INV-2041", approver: "mira" },
		output: "403: approver lacks the billing role",
		defaultOpen: true,
	},
};

const REASONING = `The log reader is back. One domain accounts for almost every bounce, so the list is fine. Northwind began to enforce DMARC on Monday, which matches the first rejection.

I can say what is known now. The fix waits until the DNS audit confirms the record.`;

export const Thinking: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'`kind="thinking"`: a muted line with no ground, behind the answer. The label comes from `status` and `duration`: "Thinking" while it runs, "Thought for 12 seconds" from milliseconds (minutes when long), a string duration as given, and "Thought" without one.',
			},
		},
	},
	render: () => (
		<Column wide>
			<ToolCall kind="thinking" status="running" />
			<ToolCall kind="thinking" status="done" duration={12_000} output={REASONING} />
			<ToolCall kind="thinking" status="done" duration={184_000} output={REASONING} />
			<ToolCall kind="thinking" status="done" duration="a moment" output={REASONING} />
			<ToolCall kind="thinking" status="done" output={REASONING} />
		</Column>
	),
};

export const ThinkingOpen: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Open, the reasoning in `output` reads as muted sans prose. A blank line starts a new paragraph.",
			},
		},
	},
	render: () => (
		<Column wide>
			<ChatMessage from="assistant" name="Claude" showCopy={false}>
				<ToolCall kind="thinking" status="done" duration={4000} output={REASONING} defaultOpen />
				<p>
					Your list is not the problem. Of the 231 bounces, 212 come from one receiving domain,
					which began to reject mail that fails DMARC on Monday.
				</p>
				<ToolCall
					name="query_database"
					status="done"
					duration={640}
					summary="sends · Beta · EU · last 7 days"
					input={{ table: "sends", campaign: "Beta · EU", range: "7d" }}
					output="3,609 sends · 231 bounced"
				/>
			</ChatMessage>
		</Column>
	),
};

export const WithAction: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"`action`: a control that belongs to the row, at its end and outside the toggle. It stays when the row is folded. Tab reaches the toggle, then the action.",
			},
		},
	},
	render: () => (
		<Column wide>
			<ToolCall
				name="write_file"
				status="done"
				duration={420}
				summary="reports/bounces-week-41.md"
				input={{ path: "reports/bounces-week-41.md" }}
				output="Wrote 38 lines"
				action={
					<Button size="sm" variant="ghost">
						Open
					</Button>
				}
			/>
			<ToolCall
				name="run_tests"
				status="error"
				duration={18_400}
				summary="webapp · 3 of 212 failed"
				input={{ suite: "webapp" }}
				output="3 failed: composer.spec.ts, thread.spec.ts, log.spec.ts"
				defaultOpen
				action={
					<Button size="sm" variant="ghost">
						View log
					</Button>
				}
			/>
			<ToolCall
				name="take_screenshot"
				status="done"
				duration={900}
				action={
					<Button size="sm" variant="ghost">
						Open
					</Button>
				}
			/>
			<ToolCall
				kind="thinking"
				status="done"
				duration={12_000}
				output={REASONING}
				action={
					<Button size="sm" variant="ghost">
						Open in log
					</Button>
				}
			/>
		</Column>
	),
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
			<ToolCall
				name="list_artifacts"
				status="done"
				duration={310}
				summary="run 8f21 · 3 artifacts"
				input={{ run: "8f21" }}
				output={["report.pdf", "diff.patch", "screenshot.png"]}
				open={open}
				onOpenChange={setOpen}
			/>
			<Note>{`open = ${open}: the story owns it through \`open\` + \`onOpenChange\`.`}</Note>
		</Column>
	);
}

export const ControlledOpen: Story = { render: () => <Controlled /> };

const LONG_URL = `https://api.open-meteo.com/v1/forecast?latitude=45.32&longitude=-75.67&hourly=${"temperature_2m,".repeat(40)}`;

export const LongSummary: Story = {
	parameters: {
		docs: {
			description: {
				story: "A summary that never wraps truncates inside a reply instead of widening it.",
			},
		},
	},
	render: () => (
		<Column wide>
			<ChatMessage from="assistant" name="Claude">
				<ToolCall name="Web fetch" status="error" summary={LONG_URL} input={{ url: LONG_URL }} />
			</ChatMessage>
		</Column>
	),
};
