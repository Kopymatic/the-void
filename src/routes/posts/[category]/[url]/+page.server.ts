import { error, fail, redirect, type Actions } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { prisma } from "#lib/server/database.ts";
import { CreateFormError } from "#lib";
import { validatePostForm } from "#lib/formValidation.ts";
import { isAdmin } from "#lib/server/isAdmin.ts";
import { getDiscordSession } from "#lib/server/getDiscordSession.ts";

export const load: PageServerLoad = async ({ params }) => {
	const category = params.category;
	const url = params.url;
	console.log(`Getting posts/${category}/${url}`);
	const post = await prisma.post.findFirst({ where: { category: category, url: url } });

	if (post) {
		return { post };
	}

	error(404, "Not found");
};

export const actions = {
	delete: async ({ params, request }) => {
		const { user, session } = await getDiscordSession(request);
		if (!session || !user?.isAdmin) error(401);

		console.log("recieved delete request");

		const category = params.category;
		const url = params.url;

		if (!category || !url) error(400, "Invalid request");

		const toDelete = await prisma.post.findFirst({ where: { category, url } });

		if (!toDelete) error(404, "Not found");

		await prisma.post
			.delete({ where: { id: toDelete.id } })
			.catch((e) => {
				console.error(e);
				error(500, "Database error");
			})
			.then(() => {
				redirect(302, "/posts");
			});
	},
	edit: async ({ request, params }) => {
		const { user, session } = await getDiscordSession(request);
		if (!session || !user?.isAdmin) error(401);

		console.log("recieved edit request");
		const formData = await request.formData();

		const result = validatePostForm(formData);
		if (result.status || result.error) {
			fail(result.status, {
				error: result.error,
				reconstructedData: result.data
			});
			return;
		}

		const { body, category, description, unlisted, url } = result.data;
		if (!url || !body) {
			console.log("The server validation function fucked up");
			fail(500, {
				error: CreateFormError.internalError
			});
			return;
		}
		const currentCategory = params.category;
		const currentUrl = params.url;

		if (!currentCategory || !currentUrl) error(400, "Invalid request");

		const toEdit = await prisma.post.findFirst({
			where: { category: currentCategory, url: currentUrl }
		});
		if (!toEdit) error(404, "Not found");

		const newPost = await prisma.post.update({
			where: { id: toEdit.id },
			data: { body, url, category, description, unlisted }
		});
		if (!newPost) {
			return fail(500, {
				error: CreateFormError.databaseError,
				message: "Unknown error with the database."
			});
		}

		redirect(302, `/posts/${newPost.category}/${newPost.url}`);
	}
} satisfies Actions;
