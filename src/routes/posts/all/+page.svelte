<script lang="ts">
	import type { PageData } from "./$types";
	import PostList from "#lib/components/PostList.svelte";

	const { data }: { data: PageData } = $props();
	const posts = $derived(data.posts);
</script>

<PostList {posts}></PostList>
