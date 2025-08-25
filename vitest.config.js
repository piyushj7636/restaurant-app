import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
		globals: true,
    environment: 'jsdom',
    exclude: [...configDefaults.exclude, 'packages/template/*'],
		coverage: {
      reporter: ['text', 'lcov', 'json']
    },
		setupFiles: "./vitest.setup.js"
  },
})