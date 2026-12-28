# Agent notes: @flysk-tech/amocrm-kommo-vue-ui-kit

Vue 3 components in the amoCRM / Kommo design.

## Using the package

Component reference for the installed version: `dist/agent-docs/index.md`
(in a consumer repo: `node_modules/@flysk-tech/amocrm-kommo-vue-ui-kit/dist/agent-docs/index.md`).
It links one file per component with props, events, slots and examples. Read it before
using a component instead of guessing the API. Component descriptions are in Russian.

Import everything from the package root, and the styles once per app:

```ts
import '@flysk-tech/amocrm-kommo-vue-ui-kit/styles'
import { Button, ButtonPrimaryTheme } from '@flysk-tech/amocrm-kommo-vue-ui-kit'
```

- Themes are objects passed through the `theme` prop. Most components require it.
- `@flysk-tech/amocrm-kommo-vue-ui-kit/theme` contains only the CSS variables; `styles` already includes them.
- For the alternative (dark) appearance wrap the tree in `<ConfigProvider :appearance="Appearance.ALTERNATIVE">`.
- `v-model` works on `Input`, `TextArea`, `InlineInput` and `Tabs` only.

Online Storybook (latest `main`): https://flysk-tech.github.io/amocrm-kommo-vue-ui-kit/

## Working on the kit

This part applies to the source repository.

Add a component in `src/components/<Name>/`:

1. `<Name>.vue`, `<Name>.types.ts`, `<Name>.themes.ts`, `<Name>.module.scss`, `index.ts`; tests in `__tests__/`.
2. Export it from `src/components/index.ts`, including every part and theme a consumer needs to assemble it.
3. Stories in `__stories__/<Name>.stories.ts` (plus `<Name>.mdx`, `Themes.mdx`); list parts in `subcomponents`.
4. Descriptions: a JSDoc comment above `meta` (component), on every prop, event, slot and exposed member,
   and above `export default {}` in each part. They become the reference shipped to consumers.

See also `COMPONENT_STANDARDS.md` and `COMPONENT_CHECKLIST.md`.

Check what the docs say:

```bash
npx storybook tools docs list
npx storybook tools docs show --id components-select
```

Before a release:

```bash
yarn type-check
yarn test --run
yarn build:package   # library, Storybook, agent docs, package check
```

Every component imported by a story must be exported from the package root, otherwise `build:package` fails.
`yarn lint` rewrites files; use `yarn eslint <files>` to check only.
