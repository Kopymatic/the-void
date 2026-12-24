import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { prisma } from "./server/database";

export const auth = betterAuth({
	baseURL: import.meta.env.BETTER_AUTH_URL,
	secret: import.meta.env.BETTER_AUTH_SECRET,
	socialProviders: {
		discord: {
			clientId: import.meta.env.DISCORD_CLIENT_ID as string,
			clientSecret: import.meta.env.DISCORD_CLIENT_SECRET as string
		}
	},
	database: prismaAdapter(prisma, {
		provider: "postgresql"
	})
});
