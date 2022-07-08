import { builtinModules } from 'module'
import { defineConfig } from 'vite'
import pkg from '../../package.json'
var isProd = process.env./* from mode option */NODE_ENV === 'production'
export default defineConfig({
  root: __dirname,
  build: {
    outDir: '../../dist/main',
    emptyOutDir: true,
    minify: isProd,
    sourcemap: !isProd,
    lib: {
      entry: 'index.ts',
      formats: ['cjs'],
      fileName: () => '[name].cjs',
    },
    rollupOptions: {
      external: [
        'electron',
        ...builtinModules,
        // @ts-ignore
        ...Object.keys(pkg.dependencies || {}),
      ],
    },
  },
})
