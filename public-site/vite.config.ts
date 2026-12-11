import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	publicDir: '../img',
	preview: {
		allowedHosts: ['official-kgp.com'],
	},
});
