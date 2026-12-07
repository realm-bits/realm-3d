import type { ComponentType } from 'react'
import type { ResearchPillarTag } from '@/data/realmData'
import { MlopsDiagram } from './MlopsDiagram'
import { MultimodalDiagram } from './MultimodalDiagram'
import { ReasoningDiagram } from './ReasoningDiagram'
import { SyntheticDataDiagram } from './SyntheticDataDiagram'

const DIAGRAMS: Record<ResearchPillarTag, ComponentType<{ className?: string }>> = {
  'Reasoning Engines': ReasoningDiagram,
  'Synthetic Data & Grounding': SyntheticDataDiagram,
  'MLOps & Scalable Systems': MlopsDiagram,
  'Multimodal Learning': MultimodalDiagram,
}

export function PillarDiagram({ tag, className }: { tag: ResearchPillarTag; className?: string }) {
  const Diagram = DIAGRAMS[tag]
  return <Diagram className={className} />
}

export { MlopsDiagram, MultimodalDiagram, ReasoningDiagram, SyntheticDataDiagram }
