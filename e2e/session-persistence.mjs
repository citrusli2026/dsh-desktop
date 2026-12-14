/** Mount the public persistence plugin in the caller's temporary home.
 *
 * 0.3.0 publishes the JSONL backend as a named-export plugin namespace
 * (`apply` + `name`) and no longer exposes a default-exported Session
 * service plugin. The storage fixture only needs `ctx.sessionPersistence`,
 * which the backend provides on its own; mounting it directly also avoids
 * inventing a fake Session service the test never uses.
 */
import { createRequire } from 'node:module'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const requireKernel = createRequire(resolve('resources/harness/node_modules/@deepseek-ai/dsh/package.json'))
const load = name => import(pathToFileURL(requireKernel.resolve(name)).href)

export async function openTestPersistence(home) {
  const { Context } = await load('@deepseek-ai/cordis')
  const Persistence = await load('@deepseek-ai/dsh-session-persistence-jsonl')
  const ctx = new Context()
  const backend = ctx.plugin(Persistence, { root: join(home, 'sessions') })
  await backend.await()
  return { storage: ctx.sessionPersistence, async dispose() { await backend.dispose() } }
}
