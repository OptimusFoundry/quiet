import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DescriptionList } from "../../../components/app/DescriptionList";
import { Button } from "../../../components/core/Button";
import { Text } from "../../../components/core/Text";
import { Collapse } from "../../../components/layout/Collapse";
import { Column, Note, Row } from "../Story";

function DetailsDemo({ startOpen = false, id }: { startOpen?: boolean; id: string }) {
	const [open, setOpen] = useState(startOpen);
	return (
		<Column>
			<Row>
				<Button
					size="sm"
					variant="secondary"
					aria-expanded={open}
					aria-controls={id}
					onClick={() => setOpen((o) => !o)}
				>
					{open ? "Hide details" : "Show details"}
				</Button>
			</Row>
			<Collapse open={open} id={id} data-testid="collapse">
				<DescriptionList
					items={[
						{ label: "Run", value: "#4182" },
						{ label: "Runner", value: "Invoice sync" },
						{ label: "Started", value: "09:14" },
						{ label: "Duration", value: "2 min 40 s" },
					]}
				/>
			</Collapse>
			<Text size="sm" color="muted">
				The content below moves with the height.
			</Text>
		</Column>
	);
}

const meta = {
	title: "Components/Layout/Collapse",
	component: Collapse,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: { open: false },
	argTypes: {
		open: { control: false },
		children: { control: false },
		ref: { control: false },
	},
	render: () => <DetailsDemo id="collapse-playground" />,
} satisfies Meta<typeof Collapse>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"The button owns `aria-expanded` and points `aria-controls` at the Collapse `id`. The content unmounts when the collapse finishes.",
			},
		},
	},
};

export const StartsOpen: Story = {
	parameters: {
		docs: { description: { story: "Open on first mount: no animation until `open` changes." } },
	},
	render: () => (
		<Column>
			<DetailsDemo id="collapse-open" startOpen />
			<Note>While closed, the content is inert: Tab skips it during the collapse.</Note>
		</Column>
	),
};
