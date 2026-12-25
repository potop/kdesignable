import { readFileSync, writeFileSync } from 'fs'
import path from 'path'

// Embeds the @formily/core typings used by the ReactionsSetter code editor, so that the
// editor needs no network request for them. Runs before tsc in `npm run build`.
const SOURCE = '@formily/core/dist/formily.core.all.d.ts'
const TARGET = 'src/components/ReactionsSetter/formilyCoreTypings.ts'

const typings = readFileSync(require.resolve(SOURCE), 'utf8')
const escaped = typings.replace(/\\|`|\$\{/g, '\\$&')

writeFileSync(
  path.resolve(__dirname, TARGET),
  `// Generated from ${SOURCE} by generate-typings.ts. Do not edit.
export const formilyCoreTypings =
  \`${escaped}\` as string
`
)
