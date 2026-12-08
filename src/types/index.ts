export interface SkillCategory {
  title: string
  items: string[]
}

export interface TechGroup {
  title: string
  items: string[]
}

export interface Project {
  title: string
  type: string
  client?: string
  contribution: string
  description: string
  responsibilities: string[]
  stack: string[]
  video?: ProjectVideo
}

export interface ProjectVideo {
  url: string
  note: string
}

export interface Experience {
  company: string
  period: string
  /** 경력 타임라인에 보이는 한 줄 요약 */
  summary: string
  projects: Project[]
}

export interface AgentBoundary {
  always: string[]
  confirm: string[]
  never: string[]
}

export interface Agent {
  handle: string
  name: string
  description: string
  persona: string[]
  knowledge: string[]
  boundary: AgentBoundary
}
