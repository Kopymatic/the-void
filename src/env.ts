import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({ ADMIN_DISCORD_ID: { schema: (input) => input } });
