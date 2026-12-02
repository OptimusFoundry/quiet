import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import {
	AccountMenu,
	AppIcon,
	AppShell,
	Button,
	ChatArtifact,
	ChatCitation,
	ChatComposer,
	ChatDivider,
	ChatMessage,
	ChatProse,
	type ChatSource,
	ChatSources,
	type ChatSubagent,
	ChatSubagents,
	ChatThread,
	Panel,
	Sidebar,
	Text,
	Toaster,
	ToolCall,
	type ToolCallProps,
	TopBar,
	toast,
	WorkspaceSwitcher,
} from "../../index";
import { NAV, useNarrow } from "./AppFrame";
import "./AgentTurn.scss";

// Agent turn — one assistant turn mid-run, made of the chat parts for agent work: thinking rows
// (ToolCall kind="thinking"), a tool call, ChatSubagents, the answer as ChatProse with ChatCitation
// markers, ChatSources and a ChatArtifact. A subagent row opens that subagent in AppShell's third
// pane, and `current` follows on the inline list. The frame is AppFrame's, composed here on AppShell
// because the screen opens the pane itself (AppFrame's own pane only toggles from the TopBar).

const AGENTS: ChatSubagent[] = [
	{
		id: "log",
		title: "Group this week's bounces by receiving domain",
		type: "log-reader",
		status: "completed",
		meta: "41s",
	},
	{
		id: "dns",
		title: "Check SPF, DKIM and DMARC for mail.sjocamp.example",
		type: "dns-auditor",
		status: "running",
		meta: "38s",
	},
	{
		id: "reputation",
		title: "Compare the sender score with last month",
		type: "reputation-check",
		status: "waiting",
	},
];

// What each subagent has done so far: the pane's transcript.
const STEPS: Record<string, ToolCallProps[]> = {
	log: [
		{
			name: "read_log",
			summary: "bounces · last 7 days",
			duration: 2100,
			input: { log: "bounces", campaign: "Beta · EU", range: "7d" },
			output: "231 rows",
		},
		{
			name: "group_by",
			summary: "receiving domain",
			duration: 380,
			input: { key: "rcpt_domain" },
			output: "northwind.example 212\nfabrikam.example 11\n6 other domains 8",
		},
		{
			name: "read_log",
			summary: "first rejection",
			duration: 910,
			input: { log: "bounces", domain: "northwind.example", order: "oldest", limit: 1 },
			output: "Mon 09:14 · 550 5.7.26 unauthenticated mail is rejected",
		},
	],
	dns: [
		{
			name: "dns_lookup",
			summary: "TXT mail",
			duration: 420,
			input: { name: "mail.sjocamp.example", type: "TXT" },
			output: "v=spf1 include:_spf.sendgrid.example ~all",
		},
		{
			name: "dns_lookup",
			summary: "TXT _dmarc",
			duration: 390,
			input: { name: "_dmarc.sjocamp.example", type: "TXT" },
			output: "v=DMARC1; p=none; rua=mailto:dmarc@sjocamp.example",
		},
		{
			name: "dns_lookup",
			summary: "TXT s1._domainkey",
			status: "running",
			input: { name: "s1._domainkey.mail.sjocamp.example", type: "TXT" },
		},
	],
	reputation: [],
};

const SOURCES: ChatSource[] = [
	{ id: "turn-source-1", title: "Sends, last 7 days", kind: "Query", href: "#turn-source-1" },
	{ id: "turn-source-2", title: "Bounce log", kind: "Log", href: "#turn-source-2" },
	{
		id: "turn-source-3",
		title: "Northwind postmaster notice",
		kind: "Web",
		href: "https://postmaster.northwind.example/notices/dmarc",
	},
];

// The pane opens on the subagent at work when it is opened from the TopBar.
const RUNNING = "dns";

const FILE = "beta-eu-bounces.csv";

/** The pane: every subagent of the turn, then the transcript of the one that is open. */
function SubagentPane({ current, onOpen }: { current: string; onOpen: (id: string) => void }) {
	const agent = AGENTS.find((a) => a.id === current);
	if (!agent) return null;
	const steps = STEPS[agent.id] ?? [];
	return (
		<div className="q-sb-app-frame__stack">
			<ChatSubagents variant="list" agents={AGENTS} current={agent.id} onOpen={onOpen} />
			<Panel variant="plain" title={agent.title} description={agent.type}>
				{steps.length > 0 ? (
					<div className="q-sb-app-frame__stack q-sb-app-frame__stack--inline">
						{steps.map((step) => (
							<ToolCall key={String(step.summary)} {...step} />
						))}
					</div>
				) : (
					<Text size="sm" color="muted">
						Waiting for the DNS audit. It has not started.
					</Text>
				)}
			</Panel>
		</div>
	);
}

function Turn({ current, onOpen }: { current: string | null; onOpen: (id: string) => void }) {
	const narrow = useNarrow();
	return (
		<section aria-label="Conversation: Beta · EU bounces" className="q-sb-agent-turn">
			<Text as="h1" heading={4}>
				Beta · EU bounces
			</Text>
			<div className="q-sb-agent-turn__column">
				<div className="q-sb-agent-turn__chat">
					{/* ChatMessage names are h3s; give the thread an h2 so the outline holds. */}
					<h2 className="q-sr-only">Messages</h2>
					<ChatThread label="Conversation with Claude">
						<ChatDivider>Today</ChatDivider>
						<ChatMessage from="user">
							Beta · EU has bounced since Monday. Find out why, and tell me what to change before
							Thursday's send.
						</ChatMessage>
						<ChatMessage from="assistant" showCopy={false}>
							<ToolCall
								kind="thinking"
								duration={12_000}
								output="A jump on one day points at a change on the receiving side, not at list quality. First the numbers, then who rejects the mail."
							/>
							<p>
								I'll find the cause before I change anything. First the week's numbers, then three
								subagents check the cause in parallel.
							</p>
							<ToolCall
								name="query_database"
								status="done"
								duration={640}
								summary="sends · Beta · EU · last 7 days"
								input={{ table: "sends", campaign: "Beta · EU", range: "7d" }}
								output="3,609 sends · 231 bounced"
							/>
							<ChatSubagents
								agents={AGENTS}
								summary="Find why northwind.example rejects Beta · EU"
								current={current}
								onOpen={onOpen}
							/>
							<ToolCall
								kind="thinking"
								duration={4000}
								defaultOpen
								output={
									"The log reader is back. One domain accounts for almost every bounce, so the list is fine. Northwind began to enforce DMARC on Monday, which matches the first rejection.\n\nI can say what is known now. The fix waits until the DNS audit confirms the record."
								}
							/>
							<ChatProse>
								<p>
									Here is what I know so far. Beta · EU bounced <strong>6.4%</strong> of its sends
									this week, above your 5% line
									<ChatCitation index={1} href="#turn-source-1" />. Almost every bounce comes from
									one receiving domain
									<ChatCitation index={2} href="#turn-source-2" />, which began to reject mail that
									fails DMARC on Monday
									<ChatCitation index={3} href="#turn-source-3" />.
								</p>
								<table>
									<thead>
										<tr>
											<th>Receiving domain</th>
											<th align="right">Bounces</th>
											<th align="right">Share</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td>northwind.example</td>
											<td align="right">212</td>
											<td align="right">91.8%</td>
										</tr>
										<tr>
											<td>fabrikam.example</td>
											<td align="right">11</td>
											<td align="right">4.8%</td>
										</tr>
										<tr>
											<td>6 other domains</td>
											<td align="right">8</td>
											<td align="right">3.5%</td>
										</tr>
									</tbody>
								</table>
								<p>
									Your list is not the problem. When the DNS audit finishes, I'll draft the record
									change for you to approve.
								</p>
							</ChatProse>
							<ChatSources sources={SOURCES} />
							<ChatArtifact
								name={FILE}
								meta="Spreadsheet · 231 rows"
								onOpen={() => toast({ title: "Opened.", meta: FILE })}
							/>
						</ChatMessage>
					</ChatThread>
					<ChatComposer
						label="Message Claude"
						busy
						onSubmit={() => {}}
						onStop={() => toast({ title: "Stopped." })}
						maxLength={4000}
						placeholder="Ask about your campaigns, or drop a file"
						toolbar={
							<Text size="xs" mono>
								Claude Opus 5.5
							</Text>
						}
						hint={narrow ? undefined : "Enter to send"}
					/>
				</div>
			</div>
		</section>
	);
}

function AgentTurnScreen() {
	// The subagent whose transcript is open in the pane; null = pane closed.
	const [current, setCurrent] = useState<string | null>(null);
	// The pane keeps showing the last subagent while it slides out.
	const shown = useRef(RUNNING);
	if (current) shown.current = current;
	return (
		<>
			<AppShell
				sidebar={
					<Sidebar
						label="Main"
						compact
						collapsedKey="quiet-patterns-sidebar"
						value="assistant"
						groups={NAV}
						header={(collapsed: boolean) => (
							<div className="q-sb-app-frame__head">
								<WorkspaceSwitcher
									collapsed={collapsed}
									name="Sjocamp"
									detail="Growth plan"
									items={[
										{ group: "Workspaces" },
										{ label: "Sjocamp", active: true, icon: <AppIcon name="check" size="sm" /> },
										{ label: "Optimus Foundry", icon: <span /> },
									]}
								/>
							</div>
						)}
						footer={(collapsed: boolean) => (
							<div className="q-sb-app-frame__foot">
								<AccountMenu
									collapsed={collapsed}
									name="Ada Park"
									detail="ada@sjocamp.com"
									items={[
										{ label: "Profile", icon: <AppIcon name="user" size="sm" /> },
										{ label: "Sign out", icon: <AppIcon name="sign-out" size="sm" /> },
									]}
								/>
							</div>
						)}
					/>
				}
				topBar={
					<TopBar
						crumbs={[
							{ label: "Workspace", href: "#" },
							{ label: "Assistant", href: "#" },
							{ label: "Beta · EU bounces" },
						]}
						actions={
							<Button
								size="sm"
								variant={current ? "secondary" : "ghost"}
								leftIcon={<AppIcon name="list" />}
								aria-expanded={current !== null}
								aria-controls="turn-subagents"
								onClick={() => setCurrent((c) => (c ? null : shown.current))}
							>
								Subagents
							</Button>
						}
					/>
				}
				panes={[
					{
						id: "turn-subagents",
						title: "Subagents",
						open: current !== null,
						onClose: () => setCurrent(null),
						children: <SubagentPane current={shown.current} onOpen={setCurrent} />,
					},
				]}
			>
				<div className="q-sb-app-frame__main">
					<Turn current={current} onOpen={setCurrent} />
				</div>
			</AppShell>
			<Toaster position="bottom-right" max={3} />
		</>
	);
}

const meta: Meta = {
	title: "Patterns/Agent turn",
	parameters: { layout: "fullscreen" },
};
export default meta;

export const Default: StoryObj = {
	render: () => <AgentTurnScreen />,
};
