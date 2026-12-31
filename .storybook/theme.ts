import { create } from "storybook/theming";

// Storybook's own chrome (sidebar, toolbar, Docs pages) in the Signal brand: Paper, Ink, square
// corners and Cobalt for the selection. Storybook can't read --q-* tokens, so these mirror
// foundry's palette (gray-0/50/100/500/900, cobalt-500) by hand.
const base = {
	brandTitle: "quiet",
	brandUrl: "./?path=/story/overview--ui-kit",
	fontBase: '"Geist", system-ui, sans-serif',
	fontCode: '"Geist Mono", ui-monospace, monospace',
	colorPrimary: "#2f45d6",
	colorSecondary: "#2f45d6",
	appBorderRadius: 0,
	inputBorderRadius: 0,
};

export const docsTheme = create({
	...base,
	base: "light",
	appBg: "#f2f4f7",
	appContentBg: "#fcfdfe",
	appPreviewBg: "#fcfdfe",
	appBorderColor: "#e4e7ec",
	textColor: "#0b0b10",
	textMutedColor: "#55545c",
	barBg: "#fcfdfe",
	barTextColor: "#55545c",
	barSelectedColor: "#2f45d6",
});

export const managerTheme = docsTheme;

// Docs pages follow the toolbar theme: foundry-dark's Ink ground, Paper text and lifted Cobalt.
export const docsDarkTheme = create({
	...base,
	base: "dark",
	colorPrimary: "#9fb1ff",
	colorSecondary: "#9fb1ff",
	appBg: "#151922",
	appContentBg: "#0b0d12",
	appPreviewBg: "#0b0d12",
	appBorderColor: "#232936",
	textColor: "#f3f6fa",
	textMutedColor: "#9aa3b2",
	barBg: "#0b0d12",
	barTextColor: "#9aa3b2",
	barSelectedColor: "#9fb1ff",
});
