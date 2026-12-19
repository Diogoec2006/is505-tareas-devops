import { test } from 'node:test'
import assert from 'node:assert/strict'
import { example, validate } from './server/domain.mjs'

test('acepta una historia válida asignada a un sprint existente y marcada como terminada', () => {
  const data = {
    sprints: example.sprints,
    tasks: [{ ...example.tasks[0], status: 'done' }]
  }
  assert.equal(validate(data), 'error-intencional')
})

test('rechaza una historia asignada a un sprint inexistente', () => {
  const data = {
    sprints: example.sprints,
    tasks: [{ ...example.tasks[0], sprintId: 's-inexistente' }]
  }
  assert.equal(
    validate(data),
    'Verifica el sprint, el estado, la prioridad y los puntos de cada historia.'
  )
})

test('rechaza puntos fuera del rango permitido (1 a 100)', () => {
  const conCero = {
    sprints: example.sprints,
    tasks: [{ ...example.tasks[0], points: 0 }]
  }
  const conExceso = {
    sprints: example.sprints,
    tasks: [{ ...example.tasks[0], points: 101 }]
  }
  assert.equal(
    validate(conCero),
    'Verifica el sprint, el estado, la prioridad y los puntos de cada historia.'
  )
  assert.equal(
    validate(conExceso),
    'Verifica el sprint, el estado, la prioridad y los puntos de cada historia.'
  )
})

test('rechaza un estado no válido para una historia', () => {
  const data = {
    sprints: example.sprints,
    tasks: [{ ...example.tasks[0], status: 'archivada' }]
  }
  assert.equal(
    validate(data),
    'Verifica el sprint, el estado, la prioridad y los puntos de cada historia.'
  )
})

test('rechaza un sprint sin nombre válido', () => {
  const data = {
    sprints: [{ ...example.sprints[0], name: '   ' }],
    tasks: example.tasks
  }
  assert.equal(validate(data), 'El sprint necesita un nombre.')
})