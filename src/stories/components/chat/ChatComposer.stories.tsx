import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { type ChatAttachment, ChatComposer } from "../../../components/chat/ChatComposer";
import { Button } from "../../../components/core/Button";
import { Column, Note, Row } from "../Story";
import { IMAGE } from "./fixtures";
import "./ChatComposer.scss";

const meta = {
	title: "Components/Chat/ChatComposer",
	component: ChatComposer,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: {
		label: "Message",
		placeholder: "Ask about a run, or drop files here",
		accept: "image/*,.pdf,.csv,.txt,.md",
		maxFiles: 4,
		maxSize: 5 * 1024 * 1024,
		hint: "4 files · 5 MB each",
		busy: false,
		disabled: false,
	},
	argTypes: {
		toolbar: { control: false },
		hint: { control: "text" },
		onChange: { control: false },
		onSubmit: { control: false },
		onStop: { control: false },
		onAttachmentsChange: { control: false },
		attachments: { control: false },
		defaultAttachments: { control: false },
		progress: { control: false },
		stop: { control: false },
		formatCount: { control: false },
	},
	decorators: [
		(Story) => (
			<Column wide>
				<Story />
			</Column>
		),
	],
} satisfies Meta<typeof ChatComposer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Enter sends, Shift+Enter is a new line. Attach, drag a file onto the box, or paste an image.",
			},
		},
	},
};

export const WithToolbar: Story = {
	parameters: {
		docs: {
			description: { story: "`toolbar` (left) for a model or tool picker; `hint` (right)." },
		},
	},
	render: (args) => (
		<ChatComposer
			{...args}
			toolbar={<span className="q-sb-chat-composer__model">Claude Opus 5.5</span>}
			hint="Enter to send"
		/>
	),
};

function Uploading() {
	const [files, setFiles] = useState<ChatAttachment[]>([
		{ id: "u1", name: "q3-invoices.pdf", size: 4_200_000, type: "application/pdf" },
		{ id: "u2", name: "runs.csv", size: 82_000, type: "text/csv" },
		{ id: "u3", name: "dashboard.png", size: 640_000, type: "image/png", src: IMAGE },
	]);
	const [progress, setProgress] = useState<Record<string, number>>({ u1: 0.15, u3: 0.6 });
	useEffect(() => {
		const t = setInterval(
			() =>
				setProgress((p) => {
					const next: Record<string, number> = {};
					for (const [k, v] of Object.entries(p)) if (v < 1) next[k] = Math.min(1, v + 0.05);
					return next;
				}),
			400,
		);
		return () => clearInterval(t);
	}, []);
	return (
		<ChatComposer
			label="Message, uploading example"
			attachments={files}
			onAttachmentsChange={setFiles}
			progress={progress}
			defaultValue="Here are the invoices and the raw run counts. What’s missing?"
			hint="Uploading…"
		/>
	);
}

export const UploadingFiles: Story = {
	parameters: {
		docs: {
			description: {
				story: "Attachments controlled by the story; `progress` by id fills each chip.",
			},
		},
	},
	render: () => <Uploading />,
};

export const Responding: Story = {
	parameters: {
		docs: { description: { story: "`busy`: Send becomes Stop and Enter doesn’t send." } },
	},
	args: { busy: true, placeholder: "Claude is responding…" },
};

export const Disabled: Story = {
	args: { disabled: true, placeholder: "This workspace is read-only" },
};

function Controlled() {
	const [value, setValue] = useState("Summarise run 8f21");
	const [sent, setSent] = useState<string[]>([]);
	return (
		<Column wide>
			<ChatComposer
				label="Message, controlled example"
				value={value}
				onChange={setValue}
				onSubmit={({ text }) => {
					setSent((s) => [...s, text]);
					setValue("");
				}}
			/>
			<Note>
				{sent.length ? `Sent: ${sent.join(" · ")}` : `value = "${value}". Press Enter to send.`}
			</Note>
		</Column>
	);
}

export const ControlledValue: Story = { render: () => <Controlled /> };

const NEAR =
	"Compare this week's bounces for Beta · EU with the last clean send, by receiving domain. ";

export const MaxLength: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"`maxLength` counts Unicode code points and is not a hard stop. The counter shows from 90% of the limit. Over the limit it takes the error colour, Send and Enter are off, and the state is announced. `formatCount` words the counter.",
			},
		},
	},
	render: () => (
		<Column wide>
			<ChatComposer
				label="Message, near the limit"
				maxLength={190}
				defaultValue={NEAR.repeat(2).trim()}
				hint="Enter to send"
			/>
			<Note>Near the limit: the counter shows, and Send still works.</Note>
			<ChatComposer
				label="Message, over the limit"
				maxLength={190}
				defaultValue={NEAR.repeat(3).trim()}
				hint="Enter to send"
			/>
			<Note>Over the limit: Send and Enter are off until the text is shorter.</Note>
			<ChatComposer
				label="Message, with a worded counter"
				maxLength={190}
				formatCount={(count, max) =>
					count > max ? `${count - max} over the limit` : `${max - count} left`
				}
				defaultValue={NEAR.repeat(3).trim()}
			/>
			<Note>`formatCount` returns the counter's text.</Note>
		</Column>
	),
};

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function Async() {
	const [log, setLog] = useState("Nothing sent yet.");
	return (
		<Column wide>
			<ChatComposer
				label="Message, send succeeds"
				defaultValue="Summarise run 8f21"
				hint="Resolves after 1 s"
				onSubmit={async ({ text }) => {
					setLog(`Sending "${text}"…`);
					await wait(1000);
					setLog(`Sent "${text}". The composer cleared.`);
				}}
			/>
			<ChatComposer
				label="Message, send refused"
				defaultValue="Pause the Beta · EU campaign"
				hint="Resolves false after 1 s"
				onSubmit={async ({ text }) => {
					setLog(`Sending "${text}"…`);
					await wait(1000);
					setLog("The server refused the message. The text is kept.");
					return false;
				}}
			/>
			<ChatComposer
				label="Message, send fails"
				defaultValue="Draft the DNS record change"
				hint="Rejects after 1 s"
				onSubmit={async ({ text }) => {
					setLog(`Sending "${text}"…`);
					await wait(1000);
					setLog("The request failed. The text is kept.");
					throw new Error("offline");
				}}
			/>
			<Note>{log}</Note>
		</Column>
	);
}

export const AsyncSubmit: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"`onSubmit` may return a promise. While it is pending, Send is off and the text is read-only. The composer clears when it resolves; it keeps the text and attachments when it resolves `false` or rejects.",
			},
		},
	},
	render: () => <Async />,
};

function ConfirmStop({ onStop }: { onStop: () => void }) {
	const [confirming, setConfirming] = useState(false);
	return confirming ? (
		<Button size="sm" variant="destructive" onClick={onStop} onBlur={() => setConfirming(false)}>
			Stop the run?
		</Button>
	) : (
		<Button size="sm" variant="secondary" onClick={() => setConfirming(true)}>
			Stop
		</Button>
	);
}

function OwnStop() {
	const [busy, setBusy] = useState(true);
	return (
		<Column wide>
			<ChatComposer
				label="Message, custom stop"
				busy={busy}
				placeholder={busy ? "Claude is responding…" : "Message Claude"}
				stop={<ConfirmStop onStop={() => setBusy(false)} />}
				onSubmit={() => setBusy(true)}
			/>
			<Row>
				<Button size="sm" variant="secondary" onClick={() => setBusy((b) => !b)}>
					{busy ? "Finish the reply" : "Start a reply"}
				</Button>
			</Row>
			<Note>
				While `busy`, `stop` replaces the built-in Stop button. Confirm the stop with the keyboard:
				focus moves to the text, not to the page.
			</Note>
		</Column>
	);
}

export const CustomStop: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"`stop`: your own stop control, here one with a confirm step. When Send and Stop swap while one has focus, focus moves to the new control, or to the text when that control is off.",
			},
		},
	},
	render: () => <OwnStop />,
};
