import React from "react";
import { Button } from "../core/Button";
import { Icon } from "../core/Icon";
import { Attachment } from "./Attachment";
import { accepts, formatBytes, toAttachment } from "./chat-utils";
import "./ChatComposer.scss";

/** A file waiting in the composer, or sent with a message. */
export interface ChatAttachment {
	id: string;
	file?: File;
	name: string;
	size?: number;
	type?: string;
	src?: string;
	/** Upload progress 0–1 (or pass the composer's `progress` map) */
	progress?: number;
	status?: "done" | "uploading" | "error";
	error?: React.ReactNode;
}
/** What `onSubmit` may return: nothing, `false` to keep the text, or a promise of either. */
// biome-ignore lint/suspicious/noConfusingVoidType: `void` lets a handler that returns nothing (`() => send()`, an async function) fit; `undefined` would refuse them.
type Sent = boolean | void;
type SubmitResult = Sent | Promise<Sent>;
export interface ChatComposerProps {
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	attachments?: ChatAttachment[];
	defaultAttachments?: ChatAttachment[];
	onAttachmentsChange?: (attachments: ChatAttachment[]) => void;
	/**
	 * Called on Enter or Send. Return nothing and the composer clears its text and attachments at
	 * once. Return a promise and the composer waits in a sending state (Send off, text read-only); it
	 * clears when the promise resolves. If the result is `false`, or the promise rejects, the text and
	 * attachments stay, so the person can send again.
	 */
	onSubmit?: (message: { text: string; attachments: ChatAttachment[] }) => SubmitResult;
	/** Called by the Stop button while `busy` */
	onStop?: () => void;
	/**
	 * Your own stop control. While `busy` it replaces the built-in Stop button, for example a Button
	 * with a confirm step. `onStop` is then yours to call.
	 */
	stop?: React.ReactNode;
	/** A reply is streaming: Send becomes Stop and Enter doesn't send */
	busy?: boolean;
	disabled?: boolean;
	placeholder?: string;
	/** Accessible name for the form and textarea (default "Message") */
	label?: string;
	/** File types, as for `<input accept>`: `"image/*,.pdf,.csv"` */
	accept?: string;
	/** Default 10 */
	maxFiles?: number;
	/** Bytes; larger files are refused and the refusal is announced */
	maxSize?: number;
	/**
	 * The longest message, in Unicode code points. Not a hard stop: the person may type past it. A
	 * counter shows from 90% of the limit; over it, the counter turns to the error colour and Send and
	 * Enter are off.
	 */
	maxLength?: number;
	/** The counter's text (default "1,912 / 2,000") */
	formatCount?: (count: number, max: number) => string;
	/** Text grows up to this many lines, then scrolls (default 10) */
	maxRows?: number;
	/** Upload progress by attachment id, 0–1 */
	progress?: Record<string, number>;
	/** Left of the toolbar: a model or tool picker */
	toolbar?: React.ReactNode;
	/** Right of the toolbar, before Send: a short mono hint */
	hint?: React.ReactNode;
	autoFocus?: boolean;
	className?: string;
	style?: React.CSSProperties;
}

const COUNT_FROM = 0.9;
const defaultFormatCount = (count: number, max: number) =>
	`${count.toLocaleString("en-US")} / ${max.toLocaleString("en-US")}`;
const isThenable = (v: unknown): v is PromiseLike<Sent> =>
	typeof v === "object" && v !== null && typeof (v as { then?: unknown }).then === "function";

/**
 * The message box. Text grows with what you type up to `maxRows`. Enter sends, Shift+Enter adds a new
 * line, and nothing sends mid-IME-composition. Files arrive by the attach button, drag-and-drop, or
 * pasting an image, and sit above the text as removable chips. While `busy`, Send becomes Stop
 * (or your own `stop` control).
 *
 * Sending is the product's job: `onSubmit({ text, attachments })`. If it returns a promise, the
 * composer waits for it and keeps the text when the send fails. `maxLength` adds a counter near the
 * limit and blocks sending over it.
 */
export function ChatComposer({
	value,
	defaultValue = "",
	onChange,
	attachments: attachmentsProp,
	defaultAttachments = [],
	onAttachmentsChange,
	onSubmit,
	onStop,
	stop,
	busy = false,
	disabled = false,
	placeholder = "Message Claude",
	label = "Message",
	accept,
	maxFiles = 10,
	maxSize,
	maxLength,
	formatCount = defaultFormatCount,
	maxRows = 10,
	progress,
	toolbar,
	hint,
	autoFocus,
	className,
	style,
}: ChatComposerProps) {
	const [innerText, setInnerText] = React.useState(defaultValue);
	const [innerFiles, setInnerFiles] = React.useState(defaultAttachments);
	const text = value ?? innerText;
	const files = attachmentsProp ?? innerFiles;
	const [dragging, setDragging] = React.useState(false);
	const [notice, setNotice] = React.useState("");
	const [sending, setSending] = React.useState(false);
	const sendingRef = React.useRef(false);
	const mounted = React.useRef(true);
	const actionRef = React.useRef<HTMLSpanElement>(null);
	const focusInAction = React.useRef(false);
	const area = React.useRef<HTMLTextAreaElement>(null);
	const picker = React.useRef<HTMLInputElement>(null);
	const removeRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
	const refocus = React.useRef<number | null>(null);
	const uid = React.useId();

	const setText = (v: string) => {
		if (value === undefined) setInnerText(v);
		onChange?.(v);
	};
	const setFiles = (next: ChatAttachment[]) => {
		if (attachmentsProp === undefined) setInnerFiles(next);
		onAttachmentsChange?.(next);
	};

	// Grow with the text: measure, then cap at maxRows (CSS max-height scrolls beyond it).
	// biome-ignore lint/correctness/useExhaustiveDependencies: `text` is the trigger — the textarea is re-measured from the DOM each time its value changes.
	React.useLayoutEffect(() => {
		const el = area.current;
		if (!el) return;
		el.style.height = "auto";
		el.style.height = `${el.scrollHeight}px`;
	}, [text]);

	// After a chip is removed, focus the chip that took its place, else the previous one, else the text.
	React.useEffect(() => {
		if (refocus.current == null) return;
		const i = refocus.current;
		refocus.current = null;
		const target = removeRefs.current[Math.min(i, files.length - 1)];
		(target || area.current)?.focus();
	}, [files]);

	React.useEffect(() => {
		mounted.current = true;
		return () => {
			mounted.current = false;
		};
	}, []);

	// Code points, not UTF-16 units: an emoji counts once, as a server that counts runes sees it.
	const count = maxLength == null ? 0 : [...text].length;
	const over = maxLength != null && count > maxLength;
	const near = maxLength != null && count >= COUNT_FROM * maxLength;
	const countText = near && maxLength != null ? formatCount(count, maxLength) : "";

	// Say the limit when the text reaches it and when it crosses it, not on every key.
	const announceLimit = React.useEffectEvent(() => {
		if (over) setNotice(`Over the limit: ${countText}. Shorten the message to send it.`);
		else if (near) setNotice(`Near the limit: ${countText}.`);
		else setNotice("");
	});
	const limitState = over ? "over" : near ? "near" : "under";
	const lastLimitState = React.useRef(limitState);
	React.useEffect(() => {
		if (lastLimitState.current === limitState) return;
		const from = lastLimitState.current;
		lastLimitState.current = limitState;
		// Dropping back under 90% only needs saying when the text was over.
		if (limitState === "under" && from !== "over") return;
		announceLimit();
	}, [limitState]);

	// Send and Stop swap in one slot. When the one that held focus goes away or turns off, focus
	// would drop to the body: hand it to the control that took its place, else to the text.
	const actionKey = busy ? (stop != null ? "custom-stop" : "stop") : "send";
	const lastActionKey = React.useRef(actionKey);
	React.useLayoutEffect(() => {
		if (lastActionKey.current === actionKey) return;
		lastActionKey.current = actionKey;
		const slot = actionRef.current;
		if (!slot || !focusInAction.current) return;
		const active = document.activeElement;
		const held = slot.contains(active) && !(active as HTMLButtonElement | null)?.disabled;
		if (held) return;
		const next = slot.querySelector<HTMLElement>(
			'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])',
		);
		(next ?? area.current)?.focus();
		focusInAction.current = slot.contains(document.activeElement);
	}, [actionKey]);

	const add = (list: FileList | File[] | null | undefined) => {
		const incoming = [...(list || [])];
		if (!incoming.length || sendingRef.current) return;
		const ok: ChatAttachment[] = [];
		const rejected: string[] = [];
		for (const f of incoming) {
			if (files.length + ok.length >= maxFiles)
				rejected.push(`${f.name}: only ${maxFiles} files per message`);
			else if (!accepts(f, accept)) rejected.push(`${f.name}: this file type isn’t supported`);
			else if (maxSize && f.size > maxSize)
				rejected.push(`${f.name}: larger than ${formatBytes(maxSize)}`);
			else ok.push(toAttachment(f));
		}
		if (ok.length) setFiles([...files, ...ok]);
		const added = ok.length
			? ok.length + (ok.length === 1 ? " file attached." : " files attached.")
			: "";
		setNotice(
			[added, rejected.length ? `Not added — ${rejected.join("; ")}.` : ""]
				.filter(Boolean)
				.join(" "),
		);
	};

	const remove = (i: number) => {
		const f = files[i];
		refocus.current = i;
		setFiles(files.filter((_, j) => j !== i));
		setNotice(`${f?.name || "File"} removed.`);
	};

	const pending = files.some(
		(f) =>
			(f.status ??
				(progress && progress[f.id] != null && progress[f.id]! < 1 ? "uploading" : "done")) ===
			"uploading",
	);
	const empty = !text.trim() && files.length === 0;
	const canSend = !disabled && !busy && !empty && !pending && !over && !sending;

	const clear = () => {
		setText("");
		setFiles([]);
		setNotice("");
	};

	const submit = () => {
		if (!canSend || sendingRef.current) return;
		const result = onSubmit?.({ text: text.trim(), attachments: files });
		// Send turns off next; keep focus in the box rather than on a dead button.
		area.current?.focus();
		if (!isThenable(result)) {
			if (result !== false) clear();
			return;
		}
		sendingRef.current = true;
		setSending(true);
		const settle = (sent: boolean) => {
			sendingRef.current = false;
			if (!mounted.current) return;
			setSending(false);
			if (sent) clear();
			else setNotice("Message not sent.");
		};
		result.then(
			(ok) => settle(ok !== false),
			() => settle(false),
		);
	};

	const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
		// keyCode 229 (deprecated, kept on purpose): Safari fires the Enter that commits an IME
		// composition with isComposing false; without it, CJK input would send half-typed text.
		if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return;
		e.preventDefault();
		submit();
	};

	const onPaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
		const pasted = [...(e.clipboardData?.files || [])];
		if (!pasted.length) return;
		e.preventDefault();
		add(pasted);
	};

	const hasFiles = (e: React.DragEvent<HTMLFormElement>) =>
		[...(e.dataTransfer?.types || [])].includes("Files");
	const dropProps: Pick<
		React.DOMAttributes<HTMLFormElement>,
		"onDragEnter" | "onDragOver" | "onDragLeave" | "onDrop"
	> = disabled
		? {}
		: {
				onDragEnter: (e) => {
					if (hasFiles(e)) {
						e.preventDefault();
						setDragging(true);
					}
				},
				onDragOver: (e) => {
					if (hasFiles(e)) {
						e.preventDefault();
						e.dataTransfer.dropEffect = "copy";
					}
				},
				onDragLeave: (e) => {
					if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
				},
				onDrop: (e) => {
					if (!hasFiles(e)) return;
					e.preventDefault();
					setDragging(false);
					add(e.dataTransfer.files);
				},
			};

	const cls = [
		"q-chat-composer",
		dragging && "q-chat-composer--dragging",
		disabled && "q-chat-composer--disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");
	return (
		<form
			className={cls}
			style={{ "--_rows": maxRows, ...style } as React.CSSProperties}
			aria-label={label}
			aria-busy={sending || undefined}
			onSubmit={(e) => {
				e.preventDefault();
				submit();
			}}
			{...dropProps}
		>
			{files.length > 0 && (
				<ul className="q-chat-composer__files" aria-label="Attachments">
					{files.map((f, i) => {
						const p = f.progress ?? progress?.[f.id];
						const status = f.status ?? (p != null && p < 1 ? "uploading" : "done");
						return (
							<li key={f.id ?? i} className="q-chat-composer__file q-anim-rise" data-state="open">
								<Attachment
									file={f.file}
									name={f.name}
									size={f.size}
									type={f.type}
									src={f.src}
									status={status}
									progress={p}
									error={f.error}
									onRemove={disabled || sending ? undefined : () => remove(i)}
									removeRef={(el) => {
										removeRefs.current[i] = el;
									}}
								/>
							</li>
						);
					})}
				</ul>
			)}
			<textarea
				ref={area}
				id={`${uid}t`}
				className="q-chat-composer__input"
				rows={1}
				value={text}
				placeholder={placeholder}
				aria-label={label}
				aria-describedby={near ? `${uid}k ${uid}c` : `${uid}k`}
				aria-invalid={over || undefined}
				readOnly={sending}
				disabled={disabled}
				autoFocus={autoFocus}
				onChange={(e) => setText(e.target.value)}
				onKeyDown={onKeyDown}
				onPaste={onPaste}
			/>
			<span id={`${uid}k`} className="q-sr-only">
				Enter to send, Shift+Enter for a new line.
			</span>
			<div className="q-chat-composer__toolbar">
				<Button
					variant="ghost"
					size="sm"
					className="q-chat-composer__attach"
					aria-label="Attach files"
					disabled={disabled || sending}
					icon={
						<span aria-hidden="true" className="q-chat-composer__plus">
							+
						</span>
					}
					onClick={() => picker.current?.click()}
				/>
				<input
					ref={picker}
					type="file"
					multiple
					accept={accept}
					tabIndex={-1}
					aria-hidden="true"
					className="q-chat-composer__picker"
					onChange={(e) => {
						add(e.target.files);
						e.target.value = "";
					}}
				/>
				{toolbar && <div className="q-chat-composer__slot">{toolbar}</div>}
				<span className="q-chat-composer__spacer" />
				{hint && <span className="q-chat-composer__hint">{hint}</span>}
				{near && (
					<span
						id={`${uid}c`}
						className="q-chat-composer__count"
						data-state={over ? "over" : undefined}
					>
						{countText}
					</span>
				)}
				<span
					ref={actionRef}
					className="q-chat-composer__action"
					onFocus={() => {
						focusInAction.current = true;
					}}
					onBlur={(e) => {
						if (!e.currentTarget.contains(e.relatedTarget)) focusInAction.current = false;
					}}
				>
					{busy && stop != null ? (
						stop
					) : busy ? (
						<Button
							type="button"
							variant="secondary"
							size="sm"
							className="q-chat-composer__send"
							aria-label="Stop responding"
							icon={<span aria-hidden="true" className="q-chat-composer__stop" />}
							onClick={() => onStop?.()}
						/>
					) : (
						<Button
							type="submit"
							variant="primary"
							size="sm"
							className="q-chat-composer__send"
							aria-label="Send message"
							disabled={!canSend}
							icon={<Icon name="arrow-up" />}
						/>
					)}
				</span>
			</div>
			{dragging && (
				<div aria-hidden="true" className="q-chat-composer__drop q-anim-fade" data-state="open">
					Drop files to attach
				</div>
			)}
			<span role="status" className="q-sr-only">
				{notice}
			</span>
		</form>
	);
}
