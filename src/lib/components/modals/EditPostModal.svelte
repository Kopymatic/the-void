<script lang="ts">
	import { enhance } from "$app/forms";
	import { CreateFormError } from "#lib";
	import type { ActionData } from "../../../routes/posts/[category]/[url]/$types";
	import BaseModal from "./BaseModal.svelte";
	import { defaultCategories } from "#lib/defaultCategories.ts";
	import { validatePostFormEnhanced } from "#lib/formValidation.ts";
	import type { Post } from "@prisma/client";
	import { invalidateAll, refreshAll } from "$app/navigation";
	import { onMount } from "svelte";
	import PrimaryButton from "../buttons/PrimaryButton.svelte";
	import SecondaryButton from "../buttons/SecondaryButton.svelte";

	let {
		currentPost,
		showModal = $bindable(),
		form
	}: { showModal: boolean; form?: ActionData; currentPost: Post } = $props();

	let { body, category, url, description, unlisted } = $derived(currentPost);
	let selectedCategory = $state(defaultCategories[0]);
	let customCategory: string | undefined = $state();
	const finalCategory = $derived(customCategory || selectedCategory);

	$effect(() => {
		if (defaultCategories.includes(category)) selectedCategory = category;
		else {
			selectedCategory = "custom";
			customCategory = category;
		}
	});

	const completeUrl = $derived(finalCategory + "/" + url);
	let error: CreateFormError | undefined = $derived(form?.error);
	const success = $derived(form?.message);

	onMount(() => {
		const interval = setInterval(() => {
			if (success) refreshAll();
		}, 1000);

		return () => {
			clearInterval(interval);
		};
	});
</script>

<BaseModal hideWhenUnfocused={false} bind:showModal>
	<form
		method="POST"
		action="?/edit"
		class="w-full"
		use:enhance={({ formData, cancel }) => {
			const validation = validatePostFormEnhanced(formData, cancel);
			if (validation.error) error = validation.error;
			else {
				showModal = false;
				//This is jank, but it makes the page update after the form is done. Ill take it
				setTimeout(() => {
					invalidateAll();
				}, 1000);
				return validation.submit;
			}
		}}
	>
		<label>
			Category
			<br />
			<select name="selectedCategory" bind:value={selectedCategory}>
				{#each defaultCategories as defaultCategory (defaultCategory)}
					<option value={defaultCategory}>{defaultCategory}</option>
				{/each}
			</select>
		</label>
		<br />
		{#if selectedCategory === "custom"}
			<label>
				Custom Category
				<br />
				<input name="customCategory" bind:value={customCategory} />
				{#if error === CreateFormError.invalidCategory || error === CreateFormError.missingCategory}
					<p class="error">{error}</p>
				{/if}
			</label>
			<br />
		{/if}
		<label>
			Desired URL for the post
			<br />
			<input name="url" type="text" required={true} bind:value={url} />
			{#if error === CreateFormError.invalidUrl || error === CreateFormError.missingUrl}
				<p class="error">{error}</p>
			{/if}
		</label>
		<p>your post will be at {completeUrl}</p>
		<label>
			Brief Description
			<br />
			<input
				name="description"
				type="text"
				maxlength={128}
				required={false}
				bind:value={description}
			/>
		</label>
		<br />
		<label>
			Body
			<br />
			<textarea name="body" required={true} bind:value={body}></textarea>
			{#if error === CreateFormError.missingBody || error === CreateFormError.missingUrl}
				<p class="error">{error}</p>
			{/if}
		</label>
		<br />
		<div>
			<div
				class="border-primary bg-secondary box-border inline-block max-h-min items-center rounded-md border-2 px-4 md:w-1/3"
			>
				<input
					id="unlisted"
					type="checkbox"
					name="unlisted"
					class="text-accent focus:ring-accent h-8 w-8 justify-self-start rounded"
					bind:checked={unlisted}
				/>
				<label for="unlisted" class="ms-2 w-full py-4">Unlisted</label>
			</div>
		</div>
		<br />
		<div class="flex flex-auto gap-2">
			<PrimaryButton icon="check" type="submit" class="w-full" text="Confirm Edit" />
			<SecondaryButton
				icon="cancel"
				text="Cancel"
				class="w-full"
				onclick={() => {
					showModal = false;
				}}
			/>
		</div>
		{#if error === CreateFormError.databaseError}
			<p class="error">{error}</p>
		{/if}
	</form>
</BaseModal>

<style>
	input[type="text"],
	textarea {
		@apply w-full;
	}
</style>
