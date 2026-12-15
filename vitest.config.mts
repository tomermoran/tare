import path from 'node:path';

import { defineConfig } from 'vitest/config';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

import { playwright } from '@vitest/browser-playwright';

// An .mts file is always ESM, so Vite loads it natively without a warning.
const dirname = import.meta.dirname;

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  test: {
    projects: [
      {
        // Node tests for domain logic, the data access layer and actions.
        // Each test file gets its own migrated in-memory database (src/test/db.ts).
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/{domain,server,db,lib}/**/*.test.ts'],
        },
        resolve: {
          alias: {
            '@': path.join(dirname, 'src'),
            // The real package throws outside a React Server Components bundle.
            'server-only': path.join(dirname, 'src/test/server-only.ts'),
          },
        },
      },
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
