import { describe, expect, it } from 'vitest'
import { getProject, projects } from './projects'

describe('portfolio project data', () => {
  it('keeps the launch order and published routes stable', () => {
    expect(projects.map(({ slug }) => slug)).toEqual(['wacontacts', 'adsfirr', 'whazzonline-vendor-onboarding'])
    expect(projects.every(({ published }) => published)).toBe(true)
  })

  it('resolves a project by slug', () => {
    expect(getProject('adsfirr')?.title).toBe('AdsFirr')
    expect(getProject('blawdigital')).toBeUndefined()
  })
})
