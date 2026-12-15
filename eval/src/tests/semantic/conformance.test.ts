import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { validateHarness } from '../../lib/schema.js'
import { validateSemantics } from '../../lib/semantic.js'
import type { HarnessDocument } from '../../lib/types.js'

const fixtures: { id: string, error: string | null, document: HarnessDocument }[] =
  JSON.parse(readFileSync(new URL('../../../../conformance/v1/validation.json', import.meta.url), 'utf8'))

describe('v1 implementation fixtures', () => {
  it.each(fixtures)('$id', ({ document, error }) => {
    if (!validateHarness(document).valid) return expect(error).toBe('schema')
    const semantic = validateSemantics(document)
    expect(semantic.valid).toBe(error === null)
    if (error) expect(semantic.errors[0]).toContain(error === 'duplicate-name' ? 'not unique' : 'env[] has no entry')
  })
})
