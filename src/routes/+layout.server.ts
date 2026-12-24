import type { LayoutServerLoad } from "./$types";
import packagejson from "../../package.json";
import { getDiscordSession } from "#lib/server/getDiscordSession.ts";

export const load: LayoutServerLoad = async (event) => {
	const packageVersion = packagejson.version;
	const commit = process.env.GIT_COMMIT ? process.env.GIT_COMMIT : undefined;
	const versions = { git: commit, package: packageVersion };

	const { user, session } = await getDiscordSession(event.request);

	return {
		user: user,
		session: session,
		versions
	};
};
