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
	appBg: "#ece9e3",
	appContentBg: "#faf8f3",
	appPreviewBg: "#faf8f3",
	appBorderColor: "#e4e1da",
	textColor: "#0b0b10",
	textMutedColor: "#55545c",
	barBg: "#faf8f3",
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
	appBg: "#17171e",
	appContentBg: "#0b0b10",
	appPreviewBg: "#0b0b10",
	appBorderColor: "#26262e",
	textColor: "#faf8f3",
	textMutedColor: "#a09ea9",
	barBg: "#0b0b10",
	barTextColor: "#a09ea9",
	barSelectedColor: "#9fb1ff",
});
