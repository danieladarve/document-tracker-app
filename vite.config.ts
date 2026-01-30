import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import mkcert from 'vite-plugin-mkcert'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
    const env = loadEnv(mode, process.cwd(), '')
    const isDev = command === 'serve'
    const useMkcert = Boolean(env.VITE_USE_MKCERT || env.USE_MKCERT)

    return {
        plugins: [
            vue(),
            ...(isDev && useMkcert ? [mkcert()] : []),
        ],
    }
});
