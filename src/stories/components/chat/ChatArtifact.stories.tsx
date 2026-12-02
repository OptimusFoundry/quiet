import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatArtifact } from "../../../components/chat/ChatArtifact";
import { ChatMessage } from "../../../components/chat/ChatMessage";
import { ChatProse } from "../../../components/chat/ChatProse";
import { Column, Note } from "../Story";
import { IMAGE } from "./fixtures";
import "./ChatArtifact.scss";

const noop = () => {};
const preview = <img src={IMAGE} alt="" />;

const meta = {
	title: "Components/Chat/ChatArtifact",
	component: ChatArtifact,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: {
		name: "q3-pipeline.xlsx",
		meta: "Spreadsheet · v3",
		variant: "row",
		current: false,
		onOpen: noop,
	},
	argTypes: {
		thumbnail: { control: false },
		meta: { control: "text" },
		onOpen: { control: false },
	},
	decorators: [
		(Story) => (
			<Column wide>
				<Story />
			</Column>
		),
	],
} satisfies Meta<typeof ChatArtifact>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const UnderAReply: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"One artifact is a `row` under the reply that made it: your thumbnail, the name, kind and version, and an Open action.",
			},
		},
	},
	render: () => (
		<ChatMessage onRetry={noop}>
			<ChatProse>
				<p>
					I rebuilt the pipeline sheet with the September numbers. The forecast tab now reads from
					the closed-won column, so it updates when a deal closes.
				</p>
			</ChatProse>
			<ChatArtifact
				name="q3-pipeline.xlsx"
				meta="Spreadsheet · v3"
				thumbnail={preview}
				onOpen={noop}
			/>
		</ChatMessage>
	),
};

export const SeveralAsCards: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Several artifacts are `card`s in a wrapping row. The whole card is the control. Without a `thumbnail` the frame shows the kind.",
			},
		},
	},
	render: () => (
		<ChatMessage onRetry={noop}>
			<ChatProse>
				<p>Three files came out of this run: the sheet, the summary for finance and the chart.</p>
			</ChatProse>
			<ul className="q-sb-chat-artifacts" aria-label="Artifacts from this reply">
				<li>
					<ChatArtifact
						variant="card"
						name="q3-pipeline.xlsx"
						meta="Spreadsheet · v3"
						thumbnail={preview}
						onOpen={noop}
					/>
				</li>
				<li>
					<ChatArtifact
						variant="card"
						name="september-billing-summary-for-finance.pdf"
						meta="PDF · v1"
						onOpen={noop}
					/>
				</li>
				<li>
					<ChatArtifact
						variant="card"
						name="Runner minutes by week"
						kind="Chart"
						meta="Chart · v2"
						href="https://example.com/artifacts/runner-minutes"
					/>
				</li>
			</ul>
		</ChatMessage>
	),
};

export const Current: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"`current` marks the artifact that is open in the pane: a deeper ground, an accent dot and `aria-current` on the control.",
			},
		},
	},
	render: () => (
		<>
			<ChatArtifact
				name="q3-pipeline.xlsx"
				meta="Spreadsheet · v3"
				thumbnail={preview}
				onOpen={noop}
				current
			/>
			<ul className="q-sb-chat-artifacts" aria-label="Artifacts from this reply">
				<li>
					<ChatArtifact
						variant="card"
						name="q3-pipeline.xlsx"
						meta="Spreadsheet · v3"
						thumbnail={preview}
						onOpen={noop}
						current
					/>
				</li>
				<li>
					<ChatArtifact variant="card" name="billing-summary.pdf" meta="PDF · v1" onOpen={noop} />
				</li>
			</ul>
		</>
	),
};

export const KeyboardFocus: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Tab reaches each card and the row's Open button. A focused card lifts like a hovered one, and the ring sits outside it.",
			},
		},
	},
	render: () => (
		<>
			<ul className="q-sb-chat-artifacts" aria-label="Artifacts from this reply">
				<li>
					<ChatArtifact
						variant="card"
						name="q3-pipeline.xlsx"
						meta="Spreadsheet · v3"
						thumbnail={preview}
						onOpen={noop}
					/>
				</li>
				<li>
					<ChatArtifact variant="card" name="billing-summary.pdf" meta="PDF · v1" onOpen={noop} />
				</li>
			</ul>
			<ChatArtifact name="runner-minutes.csv" meta="CSV · v2" onOpen={noop} />
			<Note>Press Tab to move through them; Enter or Space opens one.</Note>
		</>
	),
};

export const NotOpenable: Story = {
	parameters: {
		docs: {
			description: {
				story: "Without `onOpen` or `href` it is a plain record: no action, no hover.",
			},
		},
	},
	render: () => (
		<ChatArtifact
			name="a-very-long-artifact-name-that-does-not-fit-on-one-line-in-a-narrow-pane.docx"
			meta="Document · v12"
		/>
	),
};
