<script lang="ts">
	import { onMount } from "svelte";
	import favicon from "#lib/assets/favicon.svg";
	import { classGroups, email, projects, work } from "#lib";

	const github = "https://github.com/adriantwill";
	const sections = ["About", "Projects", "Work", "Education"];
	let active = $state("About");

	onMount(() => {
		function updateSection() {
			const nearBottom =
				window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 2;
			if (nearBottom) {
				active =
					sections.find((name) => {
						const top =
							document
								.getElementById(
									name.toLowerCase(),
								)
								?.getBoundingClientRect()
								.top ??
							Infinity;
						return (
							window.location.hash ===
								"#" +
									name.toLowerCase() &&
							top >= 0 &&
							top < window.innerHeight
						);
					}) ?? sections[sections.length - 1];
				return;
			}
			active =
				sections.findLast(
					(name) =>
						(document
							.getElementById(
								name.toLowerCase(),
							)
							?.getBoundingClientRect()
							.top ?? Infinity) <=
						120,
				) ?? "About";
		}
		updateSection();
		window.addEventListener("scroll", updateSection, {
			passive: true,
		});
		window.addEventListener("hashchange", updateSection);
		return () => {
			window.removeEventListener("scroll", updateSection);
			window.removeEventListener("hashchange", updateSection);
		};
	});

	function point(x: number, y: number) {
		const peak = (dx: number, dy: number, width: number) =>
			Math.exp(-(dx * dx + dy * dy) / width);
		const height =
			104 * peak(x - 0.16, y + 0.17, 0.16) +
			47 * peak(x + 0.47, y - 0.2, 0.1);
		return [
			(167 + 91 * x + 60 * y).toFixed(1),
			(141 - 23 * x + 32 * y - height).toFixed(1),
		].join(",");
	}
	const grid = Array.from({ length: 27 }, (_, i) => {
		const fixed = i / 13 - 1;
		const samples = Array.from(
			{ length: 57 },
			(_, j) => j / 28 - 1,
		);
		return [
			samples.map((n) => point(n, fixed)).join(" "),
			samples.map((n) => point(fixed, n)).join(" "),
		];
	});
</script>

<svelte:head>
	<title>Adrian Will · Machine Learning Engineer</title>
	<meta
		name="description"
		content="Adrian Will’s engineering portfolio. Explore machine learning projects, developer tools, and work experience."
	/>
</svelte:head>

<a class="fixed -top-20 left-2 z-5 bg-surface p-2 focus:top-2" href="#content"
	>Skip to content</a
>
<aside
	class="fixed inset-y-0 left-0 z-2 flex w-54 flex-col border-r border-edge bg-surface px-5 pt-10 pb-6.5 compact:sticky compact:inset-x-0 compact:bottom-auto compact:w-full compact:flex-row compact:items-center compact:justify-between compact:border-r-0 compact:border-b compact:py-2.5"
>
	<a
		class="flex w-fit shrink-0 items-center gap-3"
		href="#about"
		aria-label="Adrian Will, overview"
	>
		<img src={favicon} alt="" width="40" height="40" />
		<span class="font-semibold tracking-tighter narrow:hidden"
			>Adrian Will</span
		>
	</a>
	<nav
		class="mt-13 grid gap-1 compact:mt-0 compact:flex narrow:flex-wrap narrow:justify-end"
		aria-label="Main navigation"
	>
		{#each sections as section}
			<a
				class="rounded-xs px-3.5 py-2.5 text-sm font-medium hover:bg-tint hover:text-accent {active ===
				section
					? 'bg-tint text-accent'
					: 'text-muted'} narrow:px-1.5 narrow:py-2"
				href={"#" + section.toLowerCase()}
				aria-current={active === section
					? "location"
					: undefined}>{section}</a
			>
		{/each}
	</nav>
	<div
		class="mt-auto grid gap-2.5 border-t border-edge pt-5 font-medium compact:hidden"
	>
		<a href={github}
			>GitHub <span
				class="block font-mono text-xs leading-loose text-muted"
				>@adriantwill</span
			></a
		>
	</div>
</aside>

<main
	id="content"
	class="ml-54 max-w-364 px-8 md:px-10 lg:px-14 xl:px-18 2xl:px-22 compact:mx-auto narrow:px-4.5"
>
	<section
		class="grid scroll-mt-8 grid-cols-5 items-center gap-6 pt-16 lg:pt-22 xl:pt-28 2xl:pt-32 pb-14 lg:pb-16 xl:pb-20 2xl:pb-24 compact:scroll-mt-20 narrow:grid-cols-1 narrow:gap-0 narrow:pt-12 narrow:pb-6.5"
		id="about"
		aria-labelledby="name"
	>
		<div class="col-span-3 narrow:col-span-full">
			<p class="font-mono text-sm tracking-wide text-accent">
				Machine Learning Engineer
			</p>
			<h1
				id="name"
				class="mt-2 mb-4.5 text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-none font-bold tracking-tighter"
			>
				Adrian Will<span class="text-accent">.</span>
			</h1>
			<div
				class="max-w-136 text-base xl:text-lg 2xl:text-xl leading-relaxed text-muted"
			>
				<p>
					Data science and machine learning at
					General Dynamics
				</p>
				<p>
					Arizona State University computer
					science alum
				</p>
			</div>
		</div>
		<svg
			class="col-span-2 narrow:col-span-full w-full max-w-108 justify-self-center text-accent narrow:mt-4.5 narrow:w-7/10 narrow:max-w-64"
			viewBox="0 0 335 210"
			aria-hidden="true"
		>
			{#each grid as lines}
				{#each lines as points}
					<polyline
						{points}
						fill="none"
						stroke="currentColor"
						stroke-width="0.8"
					/>
				{/each}
			{/each}
		</svg>
	</section>

	<section
		class="scroll-mt-8 compact:scroll-mt-20"
		id="projects"
		aria-labelledby="projects-title"
	>
		<header
			class="mb-5.5 flex items-baseline justify-between gap-4 border-t border-edge pt-7"
		>
			<h2
				class="text-3xl lg:text-4xl leading-tight font-semibold tracking-tighter"
				id="projects-title"
			>
				Projects
			</h2>
			<span class="font-mono text-xs text-muted"
				>{projects.length} repositories</span
			>
		</header>
		<div class="grid grid-cols-2 gap-4 narrow:grid-cols-1">
			{#each projects as project}
				<article
					class="relative flex flex-col rounded-xs border border-edge bg-surface p-5 lg:p-6 xl:p-7 2xl:p-8 focus-within:border-accent hover:border-accent"
				>
					<div
						class="mb-3.5 flex items-center gap-2 font-mono text-xs text-accent"
					>
						<svg
							viewBox="0 0 24 24"
							width="16"
							height="16"
							fill="none"
							stroke="currentColor"
							stroke-width="1.6"
							aria-hidden="true"
						>
							<path
								d="M3 7a1.5 1.5 0 0 1 1.5-1.5h5l2 2h8A1.5 1.5 0 0 1 21 9v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"
							/>
						</svg>
						{project.repo}
					</div>
					<h3
						class="text-xl leading-snug font-semibold tracking-tighter"
					>
						<a
							class="after:absolute after:inset-0"
							href={github +
								"/" +
								project.repo}
							>{project.title}</a
						>
					</h3>
					<p
						class="mt-2 mb-5 leading-relaxed text-muted"
					>
						{project.description}
					</p>
					<ul
						class="mt-auto flex flex-wrap gap-1.5"
						aria-label="Technology stack"
					>
						{#each project.stack as tech}
							<li
								class="rounded-xs border border-edge bg-canvas px-2 py-0.5 text-xs leading-normal text-muted"
							>
								{tech}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<section
		class="mt-18 scroll-mt-8 compact:scroll-mt-20 narrow:mt-12"
		id="work"
		aria-labelledby="work-title"
	>
		<header
			class="mb-5.5 flex items-baseline justify-between gap-4 border-t border-edge pt-7"
		>
			<h2
				class="text-3xl lg:text-4xl leading-tight font-semibold tracking-tighter"
				id="work-title"
			>
				Work
			</h2>
		</header>
		<ul class="space-y-4">
			{#each work as job}
				<li
					class="rounded-xs border border-edge bg-surface flex items-baseline justify-between gap-4 px-6 py-5 narrow:flex-col narrow:gap-2 narrow:p-4.5"
				>
					<div>
						<h3
							class="text-xl leading-snug font-semibold tracking-tighter"
						>
							{job.company}
						</h3>
						<p class="mt-1 text-muted">
							{job.role}
						</p>
					</div>
					<span
						class="font-mono text-xs text-muted"
						>{job.dates}</span
					>
				</li>
			{/each}
		</ul>
	</section>
	<section
		class="mt-18 scroll-mt-8 compact:scroll-mt-20 narrow:mt-12"
		id="education"
		aria-labelledby="education-title"
	>
		<header
			class="mb-5.5 flex items-baseline justify-between gap-4 border-t border-edge pt-7"
		>
			<h2
				class="text-3xl lg:text-4xl leading-tight font-semibold tracking-tighter"
				id="education-title"
			>
				Education
			</h2>
		</header>
		<div class="border border-edge bg-surface p-5 sm:px-7">
			<div
				class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
			>
				<h3
					class="text-2xl font-semibold tracking-tight"
				>
					Arizona State University
				</h3>
				<time
					class="font-mono text-xs text-muted"
					datetime="2025-05">May 2025</time
				>
			</div>
			<p class="mt-1 text-muted">
				Bachelor of Science in Computer Science
			</p>
			<section
				id="classes"
				class="mt-7 max-w-3xl scroll-mt-20"
				aria-labelledby="classes-title"
			>
				<h4
					id="classes-title"
					class="mb-2 font-mono text-sm font-medium uppercase tracking-widest text-accent"
				>
					Classes
				</h4>
				<dl class="divide-y divide-edge">
					{#each classGroups as group}
						<div
							class="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-5"
						>
							<dt
								class="font-semibold"
							>
								{group.subject}
							</dt>
							<dd>
								<ul
									class="space-y-1 text-muted"
								>
									{#each group.courses as course}
										<li
										>
											{course}
										</li>
									{/each}
								</ul>
							</dd>
						</div>
					{/each}
				</dl>
			</section>
		</div>
	</section>
	<footer
		class="mt-16 border-t border-edge pt-5.5 pb-8 text-sm text-muted"
	>
		<a href={"mailto:" + email}>Email</a>
	</footer>
</main>
