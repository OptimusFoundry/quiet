import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatMessage } from "../../../components/chat/ChatMessage";
import { ChatProse } from "../../../components/chat/ChatProse";
import { CodeBlock } from "../../../components/chat/CodeBlock";
import { Column } from "../Story";
import { IMAGE, SQL } from "./fixtures";

const noop = () => {};

const meta = {
	title: "Components/Chat/ChatProse",
	component: ChatProse,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: {
		as: "div",
		children: (
			<>
				<h2>What changed in September</h2>
				<p>
					Fewer runs, but <strong>longer ones</strong>. The backfill on the 10th ran 38 hours on
					hosted runners, which bill by the minute.
				</p>
				<ul>
					<li>Hosted minutes: up 41%</li>
					<li>Self-hosted minutes: flat</li>
				</ul>
			</>
		),
	},
	argTypes: {
		as: { control: "inline-radio", options: ["div", "section", "article"] },
		children: { control: false },
	},
	decorators: [
		(Story) => (
			<Column wide>
				<Story />
			</Column>
		),
	],
} satisfies Meta<typeof ChatProse>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const LongReply: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Everything a markdown renderer makes, as plain HTML inside a `ChatMessage`: headings, lists, a task list, a quote, a table, a bare `pre`, a rule and an image.",
			},
		},
	},
	render: () => (
		<ChatMessage time={new Date(2026, 9, 8, 9, 42)} onRetry={noop}>
			<ChatProse>
				<h1>Why September’s invoice is higher</h1>
				<p>
					Short answer: <strong>fewer runs, but longer ones</strong>. The backfill on the 10th ran
					38 hours on hosted runners, which bill by the minute. Everything else is{" "}
					<em>in line with August</em>. The full breakdown is in the{" "}
					<a href="https://example.com/billing/2026-09">September billing report</a>.
				</p>
				<h2>Where the minutes went</h2>
				<p>
					Three workflows account for most of the change. I read them from <code>runs</code> joined
					to <code>runner_minutes</code>, grouped by workflow.
				</p>
				<table>
					<thead>
						<tr>
							<th>Workflow</th>
							<th>Runner</th>
							<th align="right">August</th>
							<th align="right">September</th>
							<th align="right">Change</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>backfill-events</td>
							<td>Hosted, 8 core</td>
							<td align="right">0 min</td>
							<td align="right">2,280 min</td>
							<td align="right">+2,280</td>
						</tr>
						<tr>
							<td>nightly-billing</td>
							<td>Hosted, 2 core</td>
							<td align="right">1,410 min</td>
							<td align="right">1,395 min</td>
							<td align="right">−15</td>
						</tr>
						<tr>
							<td>deploy-preview</td>
							<td>Self-hosted, eu-west</td>
							<td align="right">3,902 min</td>
							<td align="right">3,120 min</td>
							<td align="right">−782</td>
						</tr>
					</tbody>
				</table>
				<h3>What I checked</h3>
				<ol>
					<li>
						The invoice line items against the usage export.
						<ul>
							<li>Hosted minutes match to the minute.</li>
							<li>
								Storage is 4 GB over the included amount, the same as in August, so it is not the
								cause.
							</li>
						</ul>
					</li>
					<li>The runner labels on every run over one hour.</li>
					<li>
						Add-ons and seats: <del>two seats added</del> no change.
					</li>
				</ol>
				<h3>What to do next</h3>
				<ul>
					<li>
						<input type="checkbox" checked readOnly disabled /> Confirm the backfill was a one-off
					</li>
					<li>
						<input type="checkbox" checked readOnly disabled /> Compare hosted and self-hosted cost
						for an 8-core job
					</li>
					<li>
						<input type="checkbox" readOnly disabled /> Move <code>backfill-events</code> to the
						self-hosted pool
					</li>
					<li>
						<input type="checkbox" readOnly disabled /> Set a spend alert at 120% of the August
						total
					</li>
				</ul>
				<blockquote>
					<p>
						Hosted runners bill per minute, rounded up, at the rate of the runner size that picked
						up the job.
					</p>
				</blockquote>
				<h4>The label that caused it</h4>
				<p>The workflow asks for the large hosted runner by label:</p>
				<pre>
					<code>
						{"jobs:\n  backfill:\n    runs-on: [hosted, linux, 8-core]\n    timeout-minutes: 2400"}
					</code>
				</pre>
				<p>
					The run log is at
					https://ci.example.com/acme/platform/actions/runs/8f21c0de/attempts/1/logs?step=backfill-events&amp;download=true
					if you want to read it yourself.
				</p>
				<hr />
				<p>This is the dashboard view I compared against:</p>
				<p>
					<img src={IMAGE} alt="The usage dashboard for September, three tiles" width={480} />
				</p>
			</ChatProse>
		</ChatMessage>
	),
};

export const WithCodeBlock: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Map your renderer's `pre` to `CodeBlock`: a quiet component among the HTML keeps its own styles and takes the same rhythm.",
			},
		},
	},
	render: () => (
		<ChatMessage onRetry={noop}>
			<ChatProse>
				<p>
					412 runs this week, <strong>61% scheduled</strong>. This is the query I ran:
				</p>
				<CodeBlock language="sql" code={SQL} />
				<p>
					Change <code>interval '7 days'</code> to widen the window. The same numbers are on the{" "}
					<a href="https://example.com/runs">runs page</a>.
				</p>
				<h3>Next</h3>
				<ul>
					<li>Break the scheduled runs down by workflow</li>
					<li>Compare with the week before</li>
				</ul>
			</ChatProse>
		</ChatMessage>
	),
};

export const NextToPlainText: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Prose inside a message matches plain paragraphs outside it: the first reply uses `<p>` children, the second `ChatProse`. A person's bubble takes it too.",
			},
		},
	},
	render: () => (
		<>
			<ChatMessage showCopy={false}>
				<p>
					Fewer runs, but longer ones. The backfill on the 10th ran 38 hours on hosted runners,
					which bill by the minute.
				</p>
				<p>Everything else is in line with August. I left the add-ons out; they didn’t change.</p>
			</ChatMessage>
			<ChatMessage showCopy={false}>
				<ChatProse>
					<p>
						Fewer runs, but longer ones. The backfill on the 10th ran 38 hours on hosted runners,
						which bill by the minute.
					</p>
					<p>Everything else is in line with August. I left the add-ons out; they didn’t change.</p>
				</ChatProse>
			</ChatMessage>
			<ChatMessage from="user">
				<ChatProse>
					<p>
						Then move <code>backfill-events</code> to the self-hosted pool, and tell me:
					</p>
					<ul>
						<li>what it would have cost there</li>
						<li>whether the queue can take it</li>
					</ul>
				</ChatProse>
			</ChatMessage>
		</>
	),
};

export const Streaming: Story = {
	parameters: {
		docs: {
			description: {
				story: "The caret trails the last paragraph of the prose, as it does for plain text.",
			},
		},
	},
	render: () => (
		<ChatMessage status="streaming">
			<ChatProse>
				<h3>Where the minutes went</h3>
				<p>Reading the run logs now. The first long run starts at</p>
			</ChatProse>
		</ChatMessage>
	),
};
