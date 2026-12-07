import type { ComponentType } from 'react'
import type { ProjectId } from '../../data/portfolio'
import { AIImageMock } from './AIImageMock'
import { OutPassMock } from './OutPassMock'
import { SpotSenseMock } from './SpotSenseMock'

/** Illustrated mockup for each project, drawn in SVG so it stays sharp and loads instantly. */
export const projectMockups: Record<ProjectId, ComponentType> = {
  spotsense: SpotSenseMock,
  outpass: OutPassMock,
  aiimage: AIImageMock,
}
