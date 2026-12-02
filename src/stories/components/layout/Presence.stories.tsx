import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Panel } from "../../../components/app/Panel";
import { Badge } from "../../../components/core/Badge";
import { Button } from "../../../components/core/Button";
import { Text } from "../../../components/core/Text";
import { Presence, type PresenceProps } from "../../../components/layout/Presence";
import { Column, Note, Row } from "../Story";

function ToggleDemo({
	anim,
	appear,
	startOpen = true,
}: Pick<PresenceProps, "anim" | "appear"> & { startOpen?: boolean }) {
	const [open, setOpen] = useState(startOpen);
	return (
		<Column>
			<Row>
				<Button size="sm" variant="secondary" onClick={() => setOpen((o) => !o)}>
					{open ? "Hide" : "Show"} {anim}
				</Button>
			</Row>
			<Presence open={open} anim={anim} appear={appear} data-testid="presence">
				<Panel title="Export ready" as="h3">
					<Text size="sm">The nightly export finished with 318 artifacts.</Text>
				</Panel>
			</Presence>
		</Column>
	);
}

const meta = {
	title: "Components/Layout/Presence",
	component: Presence,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: { open: true, anim: "fade", appear: true, as: "div" },
	argTypes: {
		open: { control: false },
		children: { control: false },
		ref: { control: false },
	},
	render: (args) => <ToggleDemo anim={args.anim} appear={args.appear} />,
} satisfies Meta<typeof Presence>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
	parameters: {
		docs: {
			description: {
				story:
					'Hide it: the element stays in the DOM with `data-state="closing"`, `inert` and `aria-hidden`, then unmounts after `--q-dur-exit`.',
			},
		},
	},
};

export const Animations: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Every `anim`. `none` adds no class: the element still waits for the exit duration, so your own class can animate on `data-state`.",
			},
		},
	},
	render: () => (
		<Row>
			{(["fade", "rise", "drop", "scale", "slide-right", "slide-left", "none"] as const).map(
				(anim) => (
					<ToggleDemo key={anim} anim={anim} />
				),
			)}
		</Row>
	),
};

export const NoAppear: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"`appear={false}`: content that is open on first mount doesn't animate in. It animates from the first change of `open`.",
			},
		},
	},
	args: { appear: false },
};

function LastChildrenDemo() {
	const [error, setError] = useState<string | null>("The runner eu-west-2 did not answer.");
	return (
		<Column>
			<Row>
				<Button
					size="sm"
					variant="secondary"
					onClick={() => setError((e) => (e ? null : "The runner eu-west-2 did not answer."))}
				>
					{error ? "Clear the error" : "Raise the error"}
				</Button>
			</Row>
			<Presence open={error !== null} anim="rise">
				<Text size="sm" color="error">
					{error}
				</Text>
			</Presence>
			<Note>The message is null after you clear it. The exit still shows the last text.</Note>
		</Column>
	);
}

export const KeepsLastChildren: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"While closing, Presence renders the children it had while open, so the content doesn't empty before it fades.",
			},
		},
	},
	render: () => <LastChildrenDemo />,
};

function InlineDemo() {
	const [saved, setSaved] = useState(false);
	return (
		<Row>
			<Button size="sm" onClick={() => setSaved((s) => !s)}>
				{saved ? "Edit" : "Save"}
			</Button>
			<Presence as="span" open={saved}>
				<Badge variant="success">Saved</Badge>
			</Presence>
		</Row>
	);
}

export const Inline: Story = {
	parameters: {
		docs: { description: { story: '`as="span"` inside a row or a line of text.' } },
	},
	render: () => <InlineDemo />,
};
