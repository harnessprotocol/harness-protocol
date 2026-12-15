import { Ajv2020 } from 'ajv/dist/2020.js'
import { readFileSync } from 'node:fs'
import { it, expect } from 'vitest'

it('serves a complete editor schema for previously emitted Kit profiles', () => {
  const path = new URL('../../../../website/public/schema/v2/harness.schema.json', import.meta.url)
  const schema = JSON.parse(readFileSync(path, 'utf8'))
  expect(schema.$id).toBe('https://harnessprotocol.io/schema/v2/harness.schema.json')
  const validate = new Ajv2020({ strict: false, validateFormats: false }).compile(schema)
  const profile = { version: '2.1', scope: 'project', metadata: { name: 'sample', description: 'Example.' } }
  expect(validate({ ...profile, vendor: { 'copilot-vscode': {} } })).toBe(true)
  expect(validate({ ...profile, vendor: { copilot: {} } })).toBe(false)
  expect(validate({ ...profile, version: '2', vendor: { copilot: {} } })).toBe(true)
  expect(validate({ ...profile, unknown: true })).toBe(false)
  expect(validate({ ...profile, skills: [{}] })).toBe(false)
  expect(validate({ version: '2.1' })).toBe(false)
})
