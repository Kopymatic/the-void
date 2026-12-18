import { ADMIN_DISCORD_ID } from "$app/env/private";

export const isAdmin = (id: string | undefined) => {
	if (id && id === ADMIN_DISCORD_ID) {
		return true;
	}
	return false;
};
