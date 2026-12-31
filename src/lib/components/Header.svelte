<header class="split stick mx-auto pt-2 text-center">
	<div>
		<a class="logo glow-text text-4xl" href="/">Kopymatic</a>
	</div>
	<div class="links">
		<a class="glow-text" href="/">home</a>
		<a class="glow-text" href="/projects">projects</a>
		<a class="glow-text" href="/posts">blog</a>
		<a class="glow-text" href="/about">about</a>
	</div>
</header>

<style>
	.stick {
		z-index: 100;
		position: sticky;
		top: 0;
		padding-bottom: 1rem;
		background: linear-gradient(180deg, black 60%, transparent);
	}
	.split {
		@media (width >= 48rem /*768px*/) {
			justify-content: space-between;
			text-decoration-line: none;
			display: flex;
			flex-direction: row;
		}
		width: 100%;
	}
	.links {
		font-size: 1.1rem;
		align-self: center;
		color: transparent;
		display: flex;
		gap: 1rem;
		justify-content: center;
		margin: 0 auto;
		width: 100%;
		@media (width >= 48rem /*768px*/) {
			justify-content: right;
		}
	}
	.logo {
		font-family: var(--font-rock-salt), cursive;
	}
	.glow-text {
		--grad: linear-gradient(var(--angle), var(--color-kopymatic) 15%, var(--color-accent));

		background-image: var(--grad);
		color: transparent;
		background-clip: text;

		position: relative;

		&::before {
			content: "";
			position: absolute;
			inset: 0;
			z-index: -1;
			background: var(--grad);
			filter: blur(1em);

			opacity: 0;
			transition: all 400ms ease;

			will-change: opacity;
		}
		&:hover::before {
			opacity: 0.5;
		}
		&:hover {
			transition: all 400ms ease;
			animation: 2s rotate linear infinite;
		}
	}

	@keyframes rotate {
		to {
			--angle: 360deg;
		}
	}

	@property --angle {
		syntax: "<angle>";
		initial-value: 5deg;
		inherits: false;
	}
</style>
