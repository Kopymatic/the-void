import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import adapter from "@sveltejs/adapter-node";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { withPwa } from "@vite-pwa/sveltekit";

export default defineConfig({
	plugins: [
		withPwa(
			{
				// Consult https://svelte.dev/docs/kit/integrations
				// for more information about preprocessors
				preprocess: [vitePreprocess()],
				compilerOptions: { experimental: { async: true } },
				extensions: [".svelte", ".svx"],
				// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
				// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
				// See https://svelte.dev/docs/kit/adapters for more information about adapters.
				adapter: adapter(),
				paths: { origin: "https://www.kopymatic.com" }
			},
			{
				registerType: "autoUpdate",
				devOptions: { enabled: true },
				includeAssets: ["favicon.ico", "apple-touch-icon-180x180.png", "maskable-icon-512x512.png"],
				workbox: { globStrict: false },
				manifest: {
					name: "Kopymatic",
					short_name: "kopymatic",
					description: "A silly little place for my silly little thoughts",
					theme_color: "#000000",
					share_target: {
						action: "/shortcut/create",
						method: "GET",
						params: {
							url: "link",
							text: "text",
							title: "title"
						},
						enctype: "application/x-www-form-urlencoded"
					},
					icons: [
						{
							src: "pwa-192x192.png",
							sizes: "192x192",
							type: "image/png"
						},
						{
							src: "pwa-512x512.png",
							sizes: "512x512",
							type: "image/png"
						},
						{
							src: "pwa-64x64.png",
							sizes: "64x64",
							type: "image/png"
						}
					]
				}
			}
		),
		tailwindcss()
	]
});
