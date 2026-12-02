import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DescriptionList } from "../../../components/app/DescriptionList";
import { Badge } from "../../../components/core/Badge";
import { Button } from "../../../components/core/Button";
import { Text } from "../../../components/core/Text";
import { Swap } from "../../../components/layout/Swap";
import { Column, Note, Row } from "../Story";

const RUNS = [
	{ id: "#4181", runner: "Nightly export", state: "Passed" },
	{ id: "#4182", runner: "Invoice sync", state: "Running" },
	{ id: "#4183", runner: "Ledger audit", state: "Queued" },
];

function RunDemo({ appear }: { appear?: boolean }) {
	const [n, setN] = useState(0);
	const run = RUNS[n % RUNS.length] as (typeof RUNS)[number];
	return (
		<Column>
			<Row>
				<Button size="sm" variant="secondary" onClick={() => setN((x) => x + 1)}>
					Next run
				</Button>
			</Row>
			<Swap swapKey={run.id} appear={appear} data-testid="swap">
				<DescriptionList
					items={[
						{ label: "Run", value: run.id },
						{ label: "Runner", value: run.runner },
						{ label: "State", value: run.state },
					]}
				/>
			</Swap>
		</Column>
	);
}

const meta = {
	title: "Components/Layout/Swap",
	component: Swap,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: { swapKey: "#4181", appear: false, as: "div" },
	argTypes: {
		swapKey: { control: false },
		children: { control: false },
		ref: { control: false },
	},
	render: (args) => <RunDemo appear={args.appear} />,
} satisfies Meta<typeof Swap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Select the next run: `swapKey` changes, so the new details fade in. The first run did not animate.",
			},
		},
	},
};

export const Appear: Story = {
	parameters: {
		docs: { description: { story: "`appear` also fades the content in on first mount." } },
	},
	args: { appear: true },
};

function InlineDemo() {
	const [n, setN] = useState(0);
	const state = ["Queued", "Running", "Passed"][n % 3] as string;
	return (
		<Column>
			<Row>
				<Button size="sm" variant="secondary" onClick={() => setN((x) => x + 1)}>
					Advance
				</Button>
				<Text size="sm">
					Run #4182 is{" "}
					<Swap as="span" swapKey={state}>
						<Badge>{state}</Badge>
					</Swap>
				</Text>
			</Row>
			<Note>The same key keeps the element: a re-render with an equal key doesn't replay.</Note>
		</Column>
	);
}

export const Inline: Story = {
	parameters: {
		docs: { description: { story: '`as="span"` for a status inside a line of text.' } },
	},
	render: () => <InlineDemo />,
};
