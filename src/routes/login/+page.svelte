<script lang="ts">
	import { signIn, signOut } from "#lib/signIn.ts";
	import type { PageData } from "./$types";
	const { data }: { data: PageData } = $props();
</script>

{#if data.session}
	<button aria-label="sign in" onclick={signOut}> log out </button>
{:else}
	<button aria-label="sign in" onclick={signIn}> log in </button>
{/if}
