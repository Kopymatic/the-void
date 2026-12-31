<script lang="ts">
	import Article from "#lib/components/Article.svelte";
	import StoryBox from "#lib/components/StoryBox.svelte";
	import { page } from "$app/state";
	import type { SessionUser } from "#lib/server/types.ts";
	const user: SessionUser | undefined = $state(page.data.user);
	const isAdmin = user?.isAdmin;
</script>

<article class="">
	<div class="intro">
		<div class="intro-text prose prose-invert px-4 *:box-border">
			<p>
				Hello! I'm Connor! I'm a hobbyist devleoper who's been programming for almost 7 years,
				making various <a href="/projects">projects</a> and learning various tidbits about computers.
				My daily life consists of my current job at a large tech retailer repairing computer software
				and hardware.
			</p>
			<br />
			<p>
				I currently program in Typescript mostly, working on <a href="https://kopy.fyi/site-repo"
					>this site</a
				>, my discord bot (<i>currently</i> closed source), and various game projects in Godot Engine.
				I'm always trying to learn something new.
			</p>
			<br />
			<p>
				Welcome to my site! Take a look around. There's always some yellow tape, but thats because
				I'm always trying to make things better :)
			</p>
			<br />

			<StoryBox
				collapsedText="Special Mentions"
				titleText="Some cool people/projects you should check out!"
				startCollapsed={true}
			>
				<ul class="">
					<li><a target="_blank" href="https://tboogle.com/">The Boogle Box (tboogle)</a></li>
					<li><a target="_blank" href="https://alekeagle.com/">Alek Eagle (dad bot guy)</a></li>
					<li><a target="_blank" href="https://cobalt.tools/">Cobalt (media downloader)</a></li>
				</ul>
			</StoryBox>
		</div>
		<img class="cat" src="/cat.jpg" alt="My lovely amazing cat :)" />
	</div>
</article>

<style>
	.cat {
		display: none;
		max-width: 33%;
		border-radius: var(--border-radius);
		@media (width >= 48rem /*768px*/) {
			display: block;
			align-self: center;
			margin-inline: 1rem;
			mask-image:
				linear-gradient(to right, transparent, black 15%, black 85%, transparent),
				linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
			mask-composite: intersect;
		}
	}
	.intro {
		@media (width >= 48rem /*768px*/) {
			justify-content: space-between;
			text-decoration-line: none;
			display: flex;
			flex-direction: row;
			height: 93vh;
		}
		width: 100%;
	}
	.intro-text {
		align-self: center;
	}
</style>
