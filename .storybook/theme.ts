import { create } from "storybook/theming";

// Storybook's own chrome (sidebar, toolbar, Docs pages) in Original Soft: whisper-light greys,
// soft charcoal ink, concentric rounded corners, and the soft orange accent. Storybook can't
// read --q-* tokens, so these mirror foundry's palette by hand.
const base = {
	brandTitle: "quiet",
	brandUrl: "./?path=/story/overview--ui-kit",
	fontBase: '"Geist", system-ui, sans-serif',
	fontCode: '"Geist Mono", ui-monospace, monospace',
	colorPrimary: "#e0531a",
	colorSecondary: "#e0531a",
	appBorderRadius: 17,
	inputBorderRadius: 12,
};

export const docsTheme = create({
	...base,
	base: "light",
	appBg: "#f6f6f7",
	appContentBg: "#ffffff",
	appPreviewBg: "#ffffff",
	appBorderColor: "#eaeaed",
	textColor: "#3b3b42",
	textMutedColor: "#6e6e75",
	barBg: "#ffffff",
	barTextColor: "#6e6e75",
	barSelectedColor: "#e0531a",
});

export const managerTheme = docsTheme;

// Docs pages follow the toolbar theme: foundry-dark's soft charcoal ground and lifted orange.
export const docsDarkTheme = create({
	...base,
	base: "dark",
	colorPrimary: "#e88456",
	colorSecondary: "#e88456",
	appBg: "#18191d",
	appContentBg: "#121316",
	appPreviewBg: "#121316",
	appBorderColor: "#26272b",
	textColor: "#e2e2e6",
	textMutedColor: "#9a9aa0",
	barBg: "#121316",
	barTextColor: "#9a9aa0",
	barSelectedColor: "#e88456",
});
