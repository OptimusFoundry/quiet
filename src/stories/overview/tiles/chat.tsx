import { Attachment } from "../../../components/chat/Attachment";
import { ChatArtifact } from "../../../components/chat/ChatArtifact";
import { ChatComposer } from "../../../components/chat/ChatComposer";
import { ChatMessage } from "../../../components/chat/ChatMessage";
import { ChatProse } from "../../../components/chat/ChatProse";
import { ChatSources } from "../../../components/chat/ChatSources";
import { ChatSubagents } from "../../../components/chat/ChatSubagents";
import { ChatThread } from "../../../components/chat/ChatThread";
import { CodeBlock } from "../../../components/chat/CodeBlock";
import { PromptSuggestions } from "../../../components/chat/PromptSuggestions";
import { ToolCall } from "../../../components/chat/ToolCall";
import { IMAGE } from "../../components/chat/fixtures";
import type { Tile } from "./types";

export const tiles: Tile[] = [
	{
		name: "ChatThread",
		blurb: "The scrolling conversation, pinned to the newest turn while you read at the bottom.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ChatThread label="Example conversation">
					<ChatMessage from="user">Did last night’s billing run finish?</ChatMessage>
					<ChatMessage>Yes, at 02:14. Three invoices wait for approval.</ChatMessage>
				</ChatThread>
			</div>
		),
	},
	{
		name: "ChatComposer",
		blurb: "The message box: grows as you type, takes files, Send becomes Stop.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ChatComposer
					label="Example message"
					defaultValue="Summarise run 8f21, failures first"
					hint="Enter to send"
				/>
			</div>
		),
	},
	{
		name: "ChatMessage",
		blurb: "One turn: a soft bubble for a person, plain prose for Claude.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ChatMessage from="user" showCopy={false}>
					Why is September’s invoice higher?
				</ChatMessage>
				<ChatMessage status="streaming" showCopy={false}>
					<p>The backfill on the 10th ran 38 hours on</p>
				</ChatMessage>
			</div>
		),
	},
	{
		name: "ToolCall",
		blurb: "What Claude did inside a reply, folded to one line you can open.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ToolCall name="query_database" status="done" duration={840} summary="runs · 7 days" />
				<ToolCall name="web_search" status="running" summary="runner queue limits" />
				<ToolCall name="send_email" status="error" duration={2100} summary="to 3 owners" />
			</div>
		),
	},
	{
		name: "Attachment",
		blurb: "A file in a conversation: a chip in the composer, a card in a message.",
		render: () => (
			<div className="q-sb-tile-row">
				<Attachment
					name="invoice.pdf"
					size={1_240_000}
					type="application/pdf"
					onRemove={() => {}}
				/>
				<Attachment
					name="runs.png"
					size={284_000}
					type="image/png"
					src={IMAGE}
					onRemove={() => {}}
				/>
			</div>
		),
	},
	{
		name: "PromptSuggestions",
		blurb: "A few concrete starts for an empty thread instead of a blank box.",
		render: () => (
			<PromptSuggestions
				label="Example starters"
				suggestions={["Summarise this run", "Draft a reply", "Explain this invoice"]}
			/>
		),
	},
	{
		name: "CodeBlock",
		blurb: "Code in a reply: mono, a language label and Copy, no highlighter.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<CodeBlock
					language="sql"
					code={"select count(*) as runs\nfrom runs\nwhere status = 'failed';"}
				/>
			</div>
		),
	},
	{
		name: "ChatSubagents",
		blurb: "The subagents a turn started: a row each, opened in the pane.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ChatSubagents
					summary="Find why mail bounces"
					agents={[
						{ id: "1", title: "Read the bounce log", status: "completed", meta: "41s" },
						{ id: "2", title: "Audit the DNS records", status: "running", meta: "38s" },
						{ id: "3", title: "Compare the sender score", status: "waiting" },
					]}
				/>
			</div>
		),
	},
	{
		name: "ChatSources",
		blurb: "What a reply cites: a numbered row under the message.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ChatSources
					sources={[
						{ title: "Sends, last 7 days", kind: "Query" },
						{ title: "Bounce log", kind: "Log" },
					]}
				/>
			</div>
		),
	},
	{
		name: "ChatProse",
		blurb: "Typography for rendered markdown in a message; you keep your parser.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ChatProse>
					<h3>Where the minutes went</h3>
					<p>
						Fewer runs, but <strong>longer ones</strong>. See the <a href="#report">report</a>.
					</p>
					<ul>
						<li>
							Hosted minutes from <code>runs</code>: up 41%
						</li>
						<li>Self-hosted minutes: flat</li>
					</ul>
				</ChatProse>
			</div>
		),
	},
	{
		name: "ChatArtifact",
		blurb: "What a turn produced, under the reply: a row for one, cards for several.",
		wide: true,
		render: () => (
			<div className="q-sb-tile-stack">
				<ChatArtifact name="q3-pipeline.xlsx" meta="Spreadsheet · v3" onOpen={() => {}} />
			</div>
		),
	},
];
