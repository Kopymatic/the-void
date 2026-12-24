import { prisma } from "#lib/server/database.ts";
import { error, fail, redirect, type Actions } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { isAdmin } from "#lib/server/isAdmin.ts";
import { ShortcutFormError } from "#lib";
import { validateShortcutForm } from "#lib/formValidation.ts";
import { getDiscordSession } from "#lib/server/getDiscordSession.ts";

export const load: PageServerLoad = async ({ params }) => {
	const query = params.shortcut.toLowerCase();
	console.log(`Getting quick/${query}`);
	const shortcutEntry = await prisma.shortcut.findFirst({
		//Find the first where the query is either an alias or the name
		where: { OR: [{ shortcut: query }, { aliases: { has: query } }] }
	});

	if (shortcutEntry) {
		redirect(302, shortcutEntry?.redirectUrl, { external: true });
	}

	error(404, "Not found");
};

export const actions = {
	delete: async ({ params, request }) => {
		const { user, session } = await getDiscordSession(request);
		if (!session || !user?.isAdmin) error(401);

		const shortcut = params.shortcut;
		console.log("Delete shortcut request received for " + shortcut);

		if (!shortcut) error(400, "Invalid request");

		const toDelete = await prisma.shortcut.findFirst({ where: { shortcut: shortcut } });

		if (!toDelete) error(404, "Not found");

		await prisma.shortcut
			.delete({ where: { id: toDelete.id } })
			.catch((e) => {
				console.error(e);
				error(500, "Database error");
			})
			.then(() => {
				redirect(302, "/shortcut/view");
			});
	},
	edit: async ({ request, params }) => {
		const { user, session } = await getDiscordSession(request);
		if (!session || !user?.isAdmin) error(401);

		const shortcut = params.shortcut;
		console.log("Edit shortcut request received for " + shortcut);
		if (!shortcut) error(400, "Invalid request");

		const formData = await request.formData();
		const result = validateShortcutForm(formData);
		if (result.error) {
			console.log(result.status, result.error);
			fail(result.status, {
				error: result.error,
				reconstructedData: result.data
			});
			return;
		}

		const { shortcutName, destination, aliases } = result.data;
		if (!shortcutName || !destination) {
			console.log("The server validation function fucked up");
			fail(500, {
				error: ShortcutFormError.internalError
			});
			return;
		}

		const toEdit = await prisma.shortcut.findFirst({
			where: { shortcut: shortcut }
		});
		if (!toEdit) error(404, "Not found");

		const newShortcut = await prisma.shortcut.update({
			where: { id: toEdit.id },
			data: { shortcut: shortcutName, redirectUrl: destination, aliases: aliases }
		});

		if (!newShortcut) {
			return fail(500, {
				error: ShortcutFormError.databaseError,
				message: "Unknown Error with the database"
			});
		}

		redirect(303, "/shortcut/view");
	}
} satisfies Actions;
