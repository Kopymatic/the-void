import { authClient } from "./authClient";

export const signIn = async () => {
	await authClient.signIn.social({
		provider: "discord"
	});
};

export const signOut = async () => {
	await authClient.signOut();
};
