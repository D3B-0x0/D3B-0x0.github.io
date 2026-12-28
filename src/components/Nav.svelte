<script lang="ts">
	import { onMount } from "svelte";
	import { Monitor, Moon, Sun } from "@lucide/svelte";
	import { NAV, SITE } from "../data/site";

	let open = $state(false);
	let panel = $state<HTMLElement | null>(null);
	let toggle = $state<HTMLButtonElement | null>(null);

	type Mode = "system" | "light" | "dark";
	const ORDER: Mode[] = ["system", "light", "dark"];
	const LABEL: Record<Mode, string> = {
		system: "Match system theme",
		light: "Light theme",
		dark: "Dark theme",
	};

	let mode = $state<Mode>("system");

	onMount(() => {
		// The inline bootstrap in <head> has already applied the attribute
		// before first paint; read it back so the button starts in sync.
		const attr = document.documentElement.dataset.theme;
		if (attr === "light" || attr === "dark") mode = attr;
	});

	function apply(next: Mode) {
		mode = next;
		if (next === "system") {
			delete document.documentElement.dataset.theme;
			try {
				localStorage.removeItem("theme");
			} catch {
				/* storage unavailable - the choice just won't persist */
			}
		} else {
			document.documentElement.dataset.theme = next;
			try {
				localStorage.setItem("theme", next);
			} catch {
				/* storage unavailable */
			}
		}
	}

	const cycle = () => apply(ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length]);

	function close() {
		open = false;
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Escape" && open) {
			close();
			toggle?.focus();
		}
	}

	// Lock background scroll while the sheet is open, and put the focus back
	// where it came from on close.
	$effect(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		panel?.querySelector<HTMLAnchorElement>("a")?.focus();
		return () => {
			document.body.style.overflow = previous;
		};
	});

	onMount(() => {
		// Close if the viewport grows past the mobile breakpoint, otherwise the
		// sheet stays "open" behind the desktop bar.
		const mq = window.matchMedia("(min-width: 48rem)");
		const onChange = (e: MediaQueryListEvent) => e.matches && close();
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	});
</script>

<svelte:window onkeydown={onKeydown} />

<header class="nav">
	<div class="shell nav__inner">
		<a class="brand" href="#top" aria-label={`${SITE.name} — home`}>
			<span class="brand__mark" aria-hidden="true">✦</span>
			<span class="brand__name">{SITE.handle}</span>
		</a>

		<div class="nav__end">
			<!--
				Three-state theme switch. The icon shows the mode you are in;
				the accessible name says what the click will do next, so the
				control is unambiguous to a screen reader.
			-->
			<button
				class="nav__theme"
				type="button"
				onclick={cycle}
				aria-label={`Theme: ${LABEL[mode]}. Switch to ${LABEL[ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length]].toLowerCase()}.`}
				title={LABEL[mode]}>
				{#if mode === "light"}
					<Sun size={17} strokeWidth={1.75} aria-hidden="true" />
				{:else if mode === "dark"}
					<Moon size={17} strokeWidth={1.75} aria-hidden="true" />
				{:else}
					<Monitor size={17} strokeWidth={1.75} aria-hidden="true" />
				{/if}
			</button>

			<nav class="nav__links" aria-label="Sections">
				{#each NAV as item, i (item.href)}
					<a class="nav__link" href={item.href}>
						<span class="nav__index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
						{item.label}
					</a>
				{/each}
				<a
					class="btn btn--primary nav__cta"
					href={SITE.links.codebergUrl}
					target="_blank"
					rel="noopener noreferrer">
					Codeberg <span class="btn__arrow" aria-hidden="true">↗</span>
				</a>
			</nav>

			<button
				bind:this={toggle}
				class="nav__toggle"
				type="button"
				aria-expanded={open}
				aria-controls="mobile-menu"
				onclick={() => (open = !open)}>
				<span class="sr-only">{open ? "Close menu" : "Open menu"}</span>
				<svg
					width="20"
					height="20"
					viewBox="0 0 20 20"
					aria-hidden="true"
					focusable="false">
					{#if open}
						<path
							d="M4 4 L16 16 M16 4 L4 16"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round" />
					{:else}
						<path
							d="M3 6 H17 M3 10 H17 M3 14 H17"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round" />
					{/if}
				</svg>
			</button>
		</div>
	</div>
</header>

{#if open}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div class="sheet" id="mobile-menu" bind:this={panel}>
		<nav class="shell sheet__inner" aria-label="Sections">
			{#each NAV as item, i (item.href)}
				<a
					class="sheet__link"
					style={`--stagger: ${i}`}
					href={item.href}
					onclick={close}>
					<span class="sheet__index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
					<span class="sheet__label">{item.label}</span>
					<span class="sheet__arrow" aria-hidden="true">↘</span>
				</a>
			{/each}
			<a
				class="btn btn--primary sheet__cta"
				style={`--stagger: ${NAV.length}`}
				href={SITE.links.codebergUrl}
				target="_blank"
				rel="noopener noreferrer"
				onclick={close}>
				Codeberg <span class="btn__arrow" aria-hidden="true">↗</span>
			</a>
		</nav>
	</div>
{/if}

<style>
	.nav {
		position: sticky;
		inset-block-start: 0;
		z-index: 50;
		background-color: var(--color-base);
		border-block-end: 2px solid var(--color-text);
		box-shadow: 0 0.2rem 0 var(--hard-shadow);
	}

	.nav__inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-block-size: var(--nav-h);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		min-block-size: 2.75rem;
		color: var(--color-text);
		font-family: var(--font-display);
		font-size: 1.6rem;
		line-height: 1;
		letter-spacing: 0.13em;
		text-transform: uppercase;
		text-decoration: none;
		transition: color 150ms ease;
	}

	.brand:hover {
		color: var(--color-neon-pink-ink);
	}

	.brand__mark {
		display: grid;
		place-items: center;
		inline-size: 1.7rem;
		block-size: 1.7rem;
		flex: none;
		border: 2px solid var(--color-ink-dark);
		border-radius: 0;
		background-color: var(--color-neon-pink);
		color: var(--color-ink-dark);
		box-shadow: 0.14rem 0.14rem 0 var(--hard-shadow);
		font-family: var(--font-body);
		font-size: 0.85rem;
		line-height: 1;
		transition:
			rotate 320ms cubic-bezier(0.22, 1, 0.36, 1),
			translate 180ms ease;
	}

	.brand:hover .brand__mark {
		rotate: 90deg;
		translate: -0.08rem -0.08rem;
	}

	.brand__name {
		padding-block-start: 0.1em;
	}

	.nav__end {
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.nav__theme,
	.nav__toggle {
		display: grid;
		place-items: center;
		inline-size: 2.75rem;
		block-size: 2.75rem;
		flex: none;
		border: 2px solid var(--color-text);
		border-radius: 0;
		background-color: var(--color-surface);
		color: var(--color-text);
		box-shadow: 0.16rem 0.16rem 0 var(--hard-shadow);
		transition:
			translate 150ms ease,
			box-shadow 150ms ease,
			background-color 150ms ease,
			color 150ms ease,
			border-color 150ms ease;
	}

	.nav__theme:hover,
	.nav__toggle:hover {
		background-color: var(--color-neon-yellow);
		border-color: var(--color-ink-dark);
		color: var(--color-ink-dark);
		translate: -0.1rem -0.1rem;
		box-shadow: 0.28rem 0.28rem 0 var(--hard-shadow);
	}

	.nav__theme:active,
	.nav__toggle:active {
		translate: 0.08rem 0.08rem;
		box-shadow: 0 0 0 var(--hard-shadow);
		transition-duration: 70ms;
	}

	.nav__links {
		display: none;
		align-items: center;
		gap: 0.15rem;
	}

	.nav__link {
		display: inline-flex;
		align-items: center;
		gap: 0.32rem;
		min-block-size: 2.75rem;
		padding: 0.45rem 0.62rem;
		border: 2px solid transparent;
		color: var(--color-text);
		font-family: var(--font-display);
		font-size: 1.12rem;
		font-weight: 400;
		line-height: 1;
		letter-spacing: 0.11em;
		text-transform: uppercase;
		text-decoration: none;
		transition:
			background-color 140ms ease,
			color 140ms ease,
			border-color 140ms ease,
			translate 160ms ease,
			box-shadow 160ms ease;
	}

	.nav__index {
		color: var(--color-neon-pink-ink);
		font-family: var(--font-body);
		font-size: 0.62em;
		font-weight: 600;
		letter-spacing: 0.05em;
		transition: color 140ms ease;
	}

	.nav__link:hover,
	.nav__link:focus-visible {
		background-color: var(--color-text);
		border-color: var(--color-text);
		color: var(--color-base);
		translate: 0 -0.12rem;
		box-shadow: 0.18rem 0.18rem 0 var(--hard-shadow);
	}

	.nav__link:hover .nav__index,
	.nav__link:focus-visible .nav__index {
		color: var(--color-base);
	}

	.nav__cta {
		margin-inline-start: 0.4rem;
		min-block-size: 2.6rem;
		padding: 0.45rem 0.9rem 0.38rem;
		font-size: 1.02rem;
		letter-spacing: 0.1em;
		box-shadow: 0.18rem 0.18rem 0 var(--btn-hard);
	}

	.sheet {
		position: fixed;
		inset: var(--nav-h) 0 0;
		z-index: 40;
		overflow-y: auto;
		overscroll-behavior: contain;
		background-color: var(--color-base);
		background-image: radial-gradient(var(--dots) 1px, transparent 1.3px);
		background-size: 18px 18px;
		border-block-start: 2px solid var(--color-text);
	}

	.sheet__inner {
		display: flex;
		flex-direction: column;
		padding-block: 1.4rem 2.5rem;
	}

	.sheet__link {
		display: grid;
		grid-template-columns: 2.6rem minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.75rem;
		min-block-size: 4rem;
		padding: 0.5rem 0.25rem;
		border-block-end: 1px solid
			color-mix(in oklab, var(--color-text) 32%, transparent);
		color: var(--color-text);
		font-family: var(--font-display);
		font-size: clamp(2.15rem, 9vw, 3rem);
		font-weight: 400;
		line-height: 1;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		text-decoration: none;
		transition:
			background-color 150ms ease,
			color 150ms ease,
			padding 180ms cubic-bezier(0.22, 1, 0.36, 1);
		opacity: 0;
		animation: sheet-in 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
		animation-delay: calc(var(--stagger, 0) * 55ms);
	}

	.sheet__link:first-child {
		border-block-start: 2px solid var(--color-text);
	}

	.sheet__link:hover,
	.sheet__link:focus-visible {
		background-color: var(--color-text);
		color: var(--color-base);
		padding-inline-start: 0.8rem;
	}

	.sheet__index {
		align-self: start;
		padding-block-start: 0.55em;
		color: var(--color-neon-pink-ink);
		font-family: var(--font-body);
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		line-height: 1;
		transition: color 150ms ease;
	}

	.sheet__label {
		min-inline-size: 0;
	}

	.sheet__arrow {
		font-family: var(--font-body);
		font-size: 1.35rem;
		line-height: 1;
		opacity: 0;
		translate: -0.4rem 0;
		transition:
			opacity 150ms ease,
			translate 160ms ease;
	}

	.sheet__link:hover .sheet__index,
	.sheet__link:focus-visible .sheet__index {
		color: var(--color-base);
	}

	.sheet__link:hover .sheet__arrow,
	.sheet__link:focus-visible .sheet__arrow {
		opacity: 1;
		translate: 0 0;
	}

	.sheet__cta {
		align-self: flex-start;
		margin-block-start: 1.75rem;
		opacity: 0;
		animation: sheet-in 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
		animation-delay: calc(var(--stagger, 0) * 55ms);
	}

	@keyframes sheet-in {
		from {
			opacity: 0;
			translate: 0 0.8rem;
		}
		to {
			opacity: 1;
			translate: 0 0;
		}
	}

	@media (min-width: 48rem) {
		.nav__links {
			display: flex;
		}

		.nav__toggle {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.sheet__link,
		.sheet__cta {
			animation: none !important;
			opacity: 1;
		}
	}
</style>
