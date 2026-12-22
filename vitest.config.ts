import stylex, { type UserOptions } from '@stylexjs/unplugin'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import path from 'node:path'
import type { Plugin, PluginOption } from 'vite'
import { configDefaults, defineConfig } from 'vitest/config'

// Two projects. `unit` runs every test but the `start` ones in jsdom WITHOUT
// tanstackStart(): that plugin sets `optimizeDeps.include` for react and
// react-dom on the client environment, and a second prebundled copy of React
// would leave the renderer dispatcher null in every component test.
// `start`, the `*.start.test.ts` files, runs in Node WITH it (Start 1.170+
// compiles for Vitest), so the Worker entry (`src/server.ts`) and the request
// middlewares of `src/start.ts` run there as in production.
// Vitest gives this file full priority: vite.config.ts is ignored, not merged.

// StyleX is not optional here. `stylex.create` and `stylex.defineVars` are
// throwing stubs at runtime by design, so a component that calls them has to
// be compiled under Vitest too, or it throws on import and every test in the
// file fails.
//
// The options are duplicated from vite.config.ts rather than shared, because
// this file deliberately does not import that one. Two of them differ, both on
// purpose:
//   - `devMode: 'off'` would be wrong. The plugin's `apply` hook returns false
//     for `devMode: 'off'` under `command: 'serve'`, and Vitest runs as
//     'serve', so the transform would silently disappear.
//   - `devPersistToDisk` is left out. `buildStart` deletes
//     node_modules/.stylex/rules.json, which would stomp a dev server running
//     next to the test watcher.
// @stylexjs/unplugin declares every bundler factory as `(options?) => any`.
// Naming the return type once, here, keeps the plugin array checked.
const stylexVite: (options?: Partial<UserOptions>) => Plugin = stylex.vite

const stylexPlugin = stylexVite({
  useCSSLayers: true,
  devMode: 'css-only',
  runtimeInjection: false,
  // The StyleX compiler resolves `defineVars` imports itself and knows
  // nothing about tsconfig `paths`, so the `~/` alias has to be repeated here
  // or every `~/styles/tokens.stylex` import fails to compile with
  // "Could not resolve the path to the imported file".
  aliases: { '~/*': [path.join(import.meta.dirname, 'src', '*')] },
})

// Dropped on purpose. `configureServer` serves /virtual:stylex.css and starts
// a 150ms `setInterval` that polls for style changes, cleared only on an
// httpServer 'close' event. Vitest has no httpServer, so the interval outlives
// the run and every `vitest run` waits out the full 10s "something prevents 2
// Vite servers from exiting" timeout. Neither the CSS endpoint nor the poller
// has a job in a test run.
const stylexForTests: PluginOption = {
  ...stylexPlugin,
  configureServer: undefined,
}

// The Worker entry and the request middlewares, compiled by Start as in the
// app. Start's server functions still cannot be called here: called directly
// they find no request context, and over a request the plugin's server
// function resolver finds no module, so `src/server/*.ts` stays out of
// coverage below.
const START_TESTS = 'src/**/*.start.test.ts'

const config = defineConfig({
  test: {
    projects: [
      {
        resolve: { tsconfigPaths: true },
        plugins: [stylexForTests, viteReact()],
        test: {
          name: 'unit',
          globals: true,
          environment: 'jsdom',
          setupFiles: ['./src/test/setup.ts'],
          // scripts/ holds the CI gate scripts as plain .mjs, outside the TS
          // program. They still need tests, so the glob covers them too.
          include: [
            'src/**/*.{test,spec}.{ts,tsx}',
            'scripts/**/*.{test,spec}.mjs',
          ],
          exclude: [...configDefaults.exclude, START_TESTS],
          // The archive sweeps take 1 to 3 s alone and passed the 5 s default,
          // a different one each time, when several worktrees run at once.
          testTimeout: 30_000,
          restoreMocks: true,
        },
      },
      {
        resolve: { tsconfigPaths: true },
        plugins: [
          stylexForTests,
          tanstackStart({
            // Five tests sit in src/routes without the `-` prefix; the route
            // generator, which runs once as Vitest starts, would warn that
            // they export no Route.
            router: { routeFileIgnorePattern: String.raw`\.test\.tsx?$` },
          }),
        ],
        test: {
          name: 'start',
          globals: true,
          environment: 'node',
          include: [START_TESTS],
          // The first request loads the whole app through Vite's module
          // runner, which took over 5 s under a full `npm run check`.
          testTimeout: 30_000,
          restoreMocks: true,
        },
      },
    ],
    // `vitest run --changed`, the pre-push test job, follows imports, so a
    // change that reaches every test without being imported would select
    // none. Vitest's defaults cover package.json and this file; the lockfile
    // and tsconfig.json (whose `paths` resolve `~/`) join them.
    forceRerunTriggers: [
      ...configDefaults.forceRerunTriggers,
      '**/package-lock.json',
      '**/tsconfig.json',
    ],
    coverage: {
      provider: 'v8',
      // `json` writes coverage-final.json, which the fallow gate reads for
      // its per-function CRAP score.
      reporter: ['text', 'html', 'lcov', 'json'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}', 'scripts/**/*.mjs'],
      exclude: [
        'scripts/**/*.test.mjs',
        'src/routeTree.gen.ts',
        'src/router.tsx',
        'src/routes/**',
        'src/test/**',
        // The server-function wrappers: no test can call one (see
        // `START_TESTS`). The decisions they wrap live in
        // `src/server/archive/*` and are covered there.
        'src/server/*.ts',
        // A defineVars module is a compile-time artifact: StyleX inlines the
        // values at build time, so there is no runtime behaviour to cover.
        'src/**/*.stylex.ts',
        'src/**/*.d.ts',
        'src/**/*.{test,spec}.{ts,tsx}',
      ],
    },
  },
})

export default config
