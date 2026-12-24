import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { prisma } from "#lib/server/database.ts";
import { isAdmin } from "#lib/server/isAdmin.ts";
import { getDiscordSession } from "#lib/server/getDiscordSession.ts";

export const load: PageServerLoad = async ({ request }) => {
	const { user, session } = await getDiscordSession(request);
	if (!session || !user?.isAdmin) error(401);

	const posts = await prisma.post.findMany();

	const sortedPosts = posts.sort((postA, postB) => {
		return postB.createdAt.getTime() - postA.createdAt.getTime();
	});

	if (posts) return { posts: sortedPosts };
	error(404, "Not found");
};
