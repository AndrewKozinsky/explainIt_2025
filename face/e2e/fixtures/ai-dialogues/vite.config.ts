import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const directory = fileURLToPath(new URL('.', import.meta.url))
const face = fileURLToPath(new URL('../../../', import.meta.url))
export default defineConfig({
	root: directory,
	// Корень стенда — fixtures; статические файлы приложения (например логотип) лежат в face/public.
	publicDir: `${face}public`,
	define: {
		'process.env.MODE': JSON.stringify('localtest'),
		'process.env.NEXT_PUBLIC_REGION': JSON.stringify('ru'),
		'process.env.NEXT_PUBLIC_OAUTH_GITHUB_CLIENT_ID': JSON.stringify(''),
		'process.env.NEXT_PUBLIC_OAUTH_GOOGLE_CLIENT_ID': JSON.stringify(''),
		'process.env.NEXT_PUBLIC_OAUTH_YANDEX_CLIENT_ID': JSON.stringify(''),
		'process.env.NEXT_PUBLIC_OAUTH_YANDEX_REDIRECT_URL': JSON.stringify(''),
	},
	resolve: {
		alias: [
			{ find: '@/i18n/routing', replacement: `${directory}routing.tsx` },
			{ find: '@', replacement: face },
			{ find: '_pages', replacement: `${face}_pages` },
		],
	},
	esbuild: { jsx: 'automatic' },
	server: { fs: { allow: [face] } },
})
