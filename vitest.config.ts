import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  plugins: [vue(), svgLoader()],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },

  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          globals: true,
          environment: 'jsdom',
          include: ['src/**/__tests__/**/*.test.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
          exclude: ['src/**/*.e2e.test.{js,ts}', 'node_modules/**', 'dist/**'],
          coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            exclude: [
              'node_modules/',
              'src/**/*.stories.{js,ts}',
              'src/**/*.d.ts',
              'src/**/*.e2e.test.{js,ts}',
              'src/**/*.e2e-playground.{js,ts,vue}',
              'dist/',
              'playground/',
              'docs/',
              '.storybook/',
              'storybook-static/',
              'playwright/',
              'playwright-report/'
            ]
          },
          setupFiles: ['./tests/setup.ts']
        }
      },
      {
        extends: true,
        // Every story is rendered in a real browser and checked for accessibility
        plugins: [storybookTest({ configDir: fileURLToPath(new URL('./.storybook', import.meta.url)) })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            // The installed Chrome: the pinned Playwright version has no browsers downloaded
            provider: playwright({ launchOptions: { channel: 'chrome' } }),
            instances: [{ browser: 'chromium' }]
          }
        }
      }
    ]
  },

  css: {
    modules: {
      classNameStrategy: 'non-scoped'
    }
  }
})