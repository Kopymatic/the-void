import { signIn } from "#lib/signIn.ts";
import type { Actions } from "./$types";
export const actions: Actions = { default: signIn };
