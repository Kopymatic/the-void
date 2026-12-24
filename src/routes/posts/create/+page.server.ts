import { error, fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { prisma } from "#lib/server/database.ts";
import type { PageServerLoad } from "./$types";
import { CreateFormError } from "#lib";
import { defaultCategories } from "#lib/defaultCategories.ts";
import { validatePostForm } from "#lib/formValidation.ts";
import { isAdmin } from "#lib/server/isAdmin.ts";
import { getDiscordSession } from "#lib/server/getDiscordSession.ts";

export const load: PageServerLoad = async ({ request }) => {
	const { user, session } = await getDiscordSession(request);

	if (session && user?.isAdmin) {
		return {
			defaultCategories
		};
	}
	error(401);
};

export const actions = {
	post: async ({ request }) => {
		const { user, session } = await getDiscordSession(request);
		if (!session || !user?.isAdmin) error(401);

		console.log("recieved post request at /posts/create");
		const formData = await request.formData();

		const result = validatePostForm(formData);
		if (result.error) {
			fail(result.status, {
				error: result.error,
				reconstructedData: result.data
			});
		}

		const { body, category, description, unlisted, url } = result.data;
		if (!url || !body) {
			console.log("The server validation function fucked up");
			fail(500, {
				error: CreateFormError.internalError
			});
			return;
		}

		const post = await prisma.post.create({
			data: { body, url, category, description, unlisted: unlisted }
		});
		if (!post) {
			return fail(500, {
				error: CreateFormError.databaseError,
				message: "Unknown error with the database."
			});
		}
		redirect(302, `/posts/${post.category}/${post.url}`);
	}
} satisfies Actions;
