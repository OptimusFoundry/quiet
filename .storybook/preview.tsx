import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect, useRef } from "react";
import "../src/styles/fonts.css";
import { QuietRoot, type QuietRootProps } from "../src/QuietRoot";
import { defaultTheme, type ThemeName, themeNames, themes } from "../src/styles/themes/themes";
import { ThemedDocsContainer } from "./DocsTheme";

// On a story's own page, paints the iframe's body in the theme's ground, so a story shorter than
// the canvas doesn't sit as a Paper band on white. Docs pages keep their own ground.
function PageGround({ theme, on }: { theme: string; on: boolean }) {
	const ref = useRef<HTMLSpanElement>(null);
	// biome-ignore lint/correctness/useExhaustiveDependencies: theme re-reads the ground when the toolbar theme changes
	useEffect(() => {
		if (!on || !ref.current) return;
		document.body.style.background = getComputedStyle(ref.current).getPropertyValue("--q-bg");
		return () => {
			document.body.style.background = "";
		};
	}, [on, theme]);
	return <span ref={ref} hidden />;
}

// Stories may set parameters.density ("compact").
const withQuiet: Decorator = (Story, ctx) => {
	const theme = (ctx.globals.theme as ThemeName) ?? defaultTheme;
	return (
		<QuietRoot theme={theme} density={ctx.parameters.density as QuietRootProps["density"]}>
			<PageGround theme={theme} on={ctx.viewMode === "story"} />
			<Story />
		</QuietRoot>
	);
};

const preview: Preview = {
	decorators: [withQuiet],
	globalTypes: {
		theme: {
			description: "Theme",
			toolbar: {
				icon: "paintbrush",
				items: themeNames.map((value) => ({ value, title: themes[value]?.label ?? value })),
				dynamicTitle: true,
			},
		},
	},
	initialGlobals: { theme: defaultTheme },
	parameters: {
		layout: "fullscreen",
		docs: {
			container: ThemedDocsContainer,
			// The component's JSDoc, without its tags (@startingPoint is for the design artifact).
			extractComponentDescription: (component: { __docgenInfo?: { description?: string } }) =>
				(component?.__docgenInfo?.description ?? "")
					.split("\n")
					.filter((line) => !line.trim().startsWith("@"))
					.join("\n")
					.trim(),
		},
		options: {
			// Sidebar order: the kit, the rules, every component by group, then whole screens.
			storySort: {
				order: [
					"Overview",
					"Foundations",
					"Components",
					[
						"Core",
						"Forms",
						"Display",
						"Data",
						"Navigation",
						"Feedback",
						"Overlays",
						"Layout",
						"App",
						"Charts",
						"Chat",
						"Agent & trust",
					],
					"Patterns",
					"Integration",
				],
			},
		},
	},
};

export default preview;
