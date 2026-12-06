import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CSSProperties, useRef } from "react";
import { Badge, Button, Headline, Panel, Text } from "../../index";
import { cssVar, type TokenName } from "../../styles/tokens.generated";
import { GuidePage, Mono, Part, stage, useVar } from "./Guide";
import "./Brand.scss";

// The Signal brand as quiet carries it: the press kit's colours and type, each by the token that
// holds it. The hex values are read live from the tokens.

const COLOURS = [
	["Ink", "--q-fg", "Text and buttons"],
	["Paper", "--q-bg", "Ground"],
	["Mute", "--q-fg-muted", "Secondary text"],
	["Cobalt", "--q-accent", "Allowed; links, focus, selected"],
	["Orange", "--q-status-warning-mark", "Asks a person"],
	["Ember", "--q-brand", "The lantern only"],
] as const satisfies ReadonlyArray<readonly [string, TokenName, string]>;

const TINTS = [
	["Stone", "--q-tint-stone"],
	["Lilac", "--q-tint-lilac"],
	["Peach", "--q-tint-peach"],
	["Sky", "--q-tint-sky"],
	["Mint", "--q-tint-mint"],
] as const satisfies ReadonlyArray<readonly [string, TokenName]>;

function Swatch({ name, token, job }: { name: string; token: TokenName; job?: string }) {
	const ref = useRef<HTMLDivElement>(null);
	const value = useVar(ref, token);
	return (
		<div className="q-sb-brand__swatch">
			<div
				ref={ref}
				className="q-sb-brand__chip"
				style={{ "--_swatch": cssVar(token) } as CSSProperties}
			/>
			<Text weight="medium" color="heading">
				{name}
			</Text>
			<Mono>{value}</Mono>
			<Mono className="q-sb-brand__token">{token}</Mono>
			{job && (
				<Text size="sm" color="muted">
					{job}
				</Text>
			)}
		</div>
	);
}

function BrandPage() {
	return (
		<GuidePage
			title="Brand"
			doc="foundations.md"
			intro="quiet in the Signal brand: Paper and Ink, square corners, Newsreader headlines, and one colour for each verdict. Each value below is read from its token."
		>
			<Part title="Colour" rule="Ink does the work. Colour says what happened to a call.">
				<div className={`${stage} q-sb-brand__grid`}>
					{COLOURS.map(([name, token, job]) => (
						<Swatch key={token} name={name} token={token} job={job} />
					))}
				</div>
			</Part>

			<Part title="Panel tints" rule="Tints tell sections apart. They carry no meaning.">
				<div className={`${stage} q-sb-brand__grid`}>
					{TINTS.map(([name, token]) => (
						<Swatch key={token} name={name} token={token} />
					))}
				</div>
				<div className="q-sb-brand__panels">
					<Panel tint="lilac" as="h3" title="Rules" description="What each project may do." />
					<Panel
						tint="peach"
						as="h3"
						title="Approvals"
						description="Calls that wait for a person."
					/>
					<Panel tint="sky" as="h3" title="Runs" description="Every call, on record." />
					<Panel tint="mint" as="h3" title="Usage" description="Spend against each cap." />
				</div>
			</Part>

			<Part title="Verdicts" rule="Allowed is Cobalt, asks a person is Orange, blocked is red.">
				<div className={`${stage} q-sb-brand__row`}>
					<Badge variant="success">Allowed</Badge>
					<Badge variant="warning">Asks an admin</Badge>
					<Badge variant="error">Blocked</Badge>
					<Badge>Idle</Badge>
				</div>
				<div className={`${stage} q-sb-brand__row`}>
					<Button variant="primary">Approve</Button>
					<Button variant="secondary">Decline</Button>
					<Button variant="ghost">Read the docs</Button>
				</div>
			</Part>

			<Part
				title="Type"
				rule="Newsreader for headlines, Geist for body and UI, Geist Mono for runs, traces and logs."
			>
				<div className={`${stage} q-sb-brand__type`}>
					<Headline
						as="p"
						size="display"
						lead="Agents your security team will approve."
						period={false}
					/>
					<Text size="lg">
						One gateway checks every call. It allows the call, asks a person, or blocks it.
					</Text>
					<Mono>run 4812 · approved by Priya · gateway → github.push ✓</Mono>
				</div>
			</Part>
		</GuidePage>
	);
}

const meta: Meta = {
	title: "Foundations/Brand",
	parameters: { layout: "fullscreen" },
};
export default meta;

export const Default: StoryObj = { render: () => <BrandPage /> };
