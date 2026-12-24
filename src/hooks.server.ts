import { auth } from "#lib/auth.js"; // SvelteKit 2: "$lib/auth"
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env"; // SvelteKit 2: "$app/environment"
import type { HandleServerError } from "@sveltejs/kit/hooks";

export async function handle({ event, resolve }) {
	return svelteKitHandler({ event, resolve, auth, building });
}

export const handleError: HandleServerError = ({ error, event }) => {
	console.error("SERVER ERROR on", event.url.pathname, error);
	return { message: "Internal Error" };
};
