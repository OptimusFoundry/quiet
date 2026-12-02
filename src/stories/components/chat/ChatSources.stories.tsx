import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ChatMessage } from "../../../components/chat/ChatMessage";
import { ChatCitation, type ChatSource, ChatSources } from "../../../components/chat/ChatSources";
import { Column, Note } from "../Story";

const SOURCES: ChatSource[] = [
	{ id: "q-sb-source-1", title: "Sends, last 7 days", kind: "Query", href: "#q-sb-source-1" },
	{ id: "q-sb-source-2", title: "Bounce log", kind: "Log", href: "#q-sb-source-2" },
	{
		id: "q-sb-source-3",
		title: "Northwind postmaster notice",
		kind: "Web",
		href: "https://northwind.example/postmaster/dmarc",
	},
];

const MANY: ChatSource[] = [
	{ title: "DMARC enforcement at large receivers", kind: "Web", href: "https://example.com/dmarc" },
	{ title: "RFC 7489", kind: "Web", href: "https://example.com/rfc7489" },
	{ title: "Sends, last 7 days", kind: "Query" },
	{ title: "Bounce log", kind: "Log" },
	{ title: "SPF record syntax", kind: "Web", href: "https://example.com/spf" },
	{ title: "Sender score, September", kind: "Query" },
	{ title: "Northwind postmaster notice", kind: "Web", href: "https://example.com/notice" },
	{ title: "DKIM key rotation runbook", href: "/docs/runbooks/dkim" },
];

const meta = {
	title: "Components/Chat/ChatSources",
	component: ChatSources,
	tags: ["autodocs"],
	parameters: { layout: "padded" },
	args: { sources: SOURCES, label: "Sources" },
	decorators: [
		(Story) => (
			<Column wide>
				<Story />
			</Column>
		),
	],
} satisfies Meta<typeof ChatSources>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const InMessage: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Under a reply, with a `ChatCitation` after each claim. A citation's `href` points at the `id` of its source.",
			},
		},
	},
	render: () => (
		<ChatMessage from="assistant" name="Claude" showCopy={false}>
			<p>
				Here is what I know so far. Beta · EU bounced 6.4% of its sends this week, above your 5%
				line
				<ChatCitation index={1} href="#q-sb-source-1" />. Of the 231 bounces, 212 come from one
				receiving domain, northwind.example
				<ChatCitation index={2} href="#q-sb-source-2" />, which began to reject mail that fails
				DMARC on Monday
				<ChatCitation index={3} href="#q-sb-source-3" />.
			</p>
			<p>Your list is not the problem.</p>
			<ChatSources sources={SOURCES} />
		</ChatMessage>
	),
};

export const Many: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"Many sources wrap to more lines beside the label. A source without `href` is static; an in-app path goes through the router link and has no external mark.",
			},
		},
	},
	args: { sources: MANY },
};

export const LongTitle: Story = {
	parameters: {
		docs: {
			description: {
				story: "A long title truncates; the full title is in the tooltip. Shown at 420 wide.",
			},
		},
	},
	render: () => (
		<Column>
			<ChatSources
				sources={[
					{
						title:
							"Changes to how we handle unauthenticated mail from bulk senders, and what to do before the deadline",
						kind: "Web",
						href: "https://northwind.example/postmaster/2026/unauthenticated-mail",
					},
					{ title: "Bounce log", kind: "Log" },
				]}
			/>
		</Column>
	),
};

export const WebSearch: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"The results of a web search or fetch (a title and a URL each) with another `label`.",
			},
		},
	},
	args: {
		label: "Searched",
		sources: [
			{ title: "DMARC: what changes in 2026", kind: "example.com", href: "https://example.com/a" },
			{ title: "Bulk sender guidelines", kind: "example.org", href: "https://example.org/b" },
			{ title: "Postmaster tools", kind: "example.net", href: "https://example.net/c" },
		],
	},
};

function Citations() {
	const [picked, setPicked] = useState<number | null>(null);
	return (
		<Column>
			<ChatMessage from="assistant" name="Claude" showCopy={false}>
				<p>
					A link
					<ChatCitation index={1} href="#q-sb-source-1" />, a button that reports the source it
					points at
					<ChatCitation index={2} onClick={() => setPicked(2)} />, a static mark
					<ChatCitation index={3} />, and two for one claim
					<ChatCitation index={4} onClick={() => setPicked(4)} />
					<ChatCitation index={12} onClick={() => setPicked(12)} />. Lines keep their height, and a
					marker never starts a line on its own: it stays with the word before it, whatever the
					width
					<ChatCitation index={5} onClick={() => setPicked(5)} />.
				</p>
			</ChatMessage>
			<Note>{picked == null ? "Nothing picked yet." : `onClick: source ${picked}`}</Note>
		</Column>
	);
}

export const Citation: Story = {
	parameters: {
		docs: {
			description: {
				story:
					"`ChatCitation` alone: a link with `href`, a button with only `onClick`, a static mark with neither.",
			},
		},
	},
	render: () => <Citations />,
};
