import test from 'node:test'
import assert from 'node:assert/strict'
import { apply } from '../index.js'

function makeCtx(options = {}) {
  const state = { provider: null, injectCalls: [], tools: options.tools, warnings: [] }
  const ctx = {
    skills: {
      registerProvider(provider, label) {
        state.provider = { provider, label }
      },
    },
    effect(fn) {
      return fn()
    },
    get(name) {
      return name === 'tools' ? state.tools : undefined
    },
    logger: {
      warn(message) {
        state.warnings.push(message)
      },
    },
  }
  if (options.lateTools === undefined) {
    ctx.inject = (names, callback) => {
      state.injectCalls.push({ names, callback })
    }
  }
  return { ctx, state }
}

test('DSH 0.4: the tool registers when tools mounts after activation', () => {
  const { ctx, state } = makeCtx()
  apply(ctx, {})
  assert.ok(state.provider, 'the skill provider registers at activation')
  assert.equal(state.injectCalls.length, 1)
  assert.deepEqual(state.injectCalls[0].names, ['tools'])
  assert.equal(state.tools, undefined, 'tools is not available during apply')

  const registered = []
  state.tools = { register(tool) { registered.push(tool); return () => {} } }
  const scoped = {
    get: (name) => (name === 'tools' ? state.tools : undefined),
    effect: (fn) => fn(),
  }
  state.injectCalls[0].callback(scoped)
  assert.equal(registered.length, 1)
  assert.equal(registered[0].name, 'stageshow_self_check')
  assert.equal(typeof registered[0].execute, 'function')
})

test('older DSH without ctx.inject: the direct read still registers the tool', () => {
  const registered = []
  const tools = { register(tool) { registered.push(tool); return () => {} } }
  const { ctx } = makeCtx({ tools, lateTools: true })
  apply(ctx, {})
  assert.equal(registered.length, 1)
  assert.equal(registered[0].name, 'stageshow_self_check')
})

test('a composition without tools still loads the skill', () => {
  const { ctx, state } = makeCtx()
  apply(ctx, {})
  assert.ok(state.provider)
  const scoped = { get: () => undefined, effect: (fn) => fn() }
  assert.doesNotThrow(() => state.injectCalls[0].callback(scoped))
})
