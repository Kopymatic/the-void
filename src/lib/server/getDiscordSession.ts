import { auth } from "#lib/auth.ts";
import { isAdmin } from "./isAdmin";

export const getDiscordSession = async (request: Request) => {
	const session = await auth.api.getSession({
		headers: request.headers
	});

	let user:
		| {
				scopes: string[];
				id: string;
				createdAt: Date;
				updatedAt: Date;
				userId: string;
				providerId: string;
				accountId: string;
				isAdmin: boolean;
		  }
		| undefined = undefined;

	if (session) {
		const accounts = await auth.api.listUserAccounts({ headers: request.headers });

		const discordAccount = accounts.find((acc) => acc.providerId === "discord");

		const userIsAdmin = isAdmin(discordAccount?.accountId);
		if (discordAccount) {
			user = { ...discordAccount, isAdmin: userIsAdmin };
		}
	}
	return { user, session };
};
