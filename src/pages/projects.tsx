import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AppWindow, ChevronDown, Play, Pointer, Smartphone, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/shared/ui/badge'
import { PageHeader } from '@/shared/page-header'
import { experiences } from '@/features/projects/data'
import { projectSlug } from '@/features/projects/slug'

const allProjects = experiences.flatMap((experience) => experience.projects)
const soloCount = allProjects.filter((p) => p.contribution === '100%').length

const typeMeta: Record<string, { label: string; icon: LucideIcon; className: string }> = {
  APP: { label: '모바일 앱', icon: Smartphone, className: 'text-foreground' },
  KIOSK: { label: '체험형 키오스크', icon: Pointer, className: 'text-signal' },
  WEB: { label: '웹사이트', icon: AppWindow, className: 'text-muted-foreground' },
}

const filters = ['ALL', ...Object.keys(typeMeta)] as const
type Filter = (typeof filters)[number]

// 'KIOSK / WEB' 처럼 복합 유형은 각각의 유형으로 분리
const typesOf = (type: string) => type.split('/').map((t) => t.trim())

export default function Projects() {
  const { hash } = useLocation()
  const hashId = decodeURIComponent(hash.slice(1))
  const [filter, setFilter] = useState<Filter>('ALL')
  // 우선 모든 프로젝트를 펼친 상태로 시작 (개별 접기/펼치기는 유지)
  const [open, setOpen] = useState<string[]>(() =>
    allProjects.map((project) => projectSlug(project.title)),
  )

  useEffect(() => {
    if (!hashId) return
    document.getElementById(hashId)?.scrollIntoView({ block: 'center' })
  }, [hashId])

  const toggle = (id: string) =>
    setOpen((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
    )

  const countOf = (f: Filter) =>
    f === 'ALL'
      ? allProjects.length
      : allProjects.filter((p) => typesOf(p.type).includes(f)).length

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <PageHeader
        index="02"
        eyebrow="Experience"
        title="Projects"
        description={`${
          soloCount === allProjects.length
            ? `${allProjects.length}개 프로젝트 모두`
            : `${allProjects.length}개 프로젝트 중 ${soloCount}개를`
        } 기여도 100%로 직접 맡았습니다. 항목을 펼치면 맡은 일과 기술 스택을 볼 수 있습니다.`}
      />

      <div
        role="group"
        aria-label="프로젝트 유형 필터"
        className="mt-10 flex flex-wrap gap-2"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
              filter === f && 'border-foreground bg-foreground text-background hover:text-background',
            )}
          >
            {f === 'ALL' ? '전체' : typeMeta[f].label}
            <span className="tabular-nums opacity-60">{countOf(f)}</span>
          </button>
        ))}
      </div>

      <ol className="mt-14 flex flex-col">
        {experiences.map((experience) => {
          const projects = experience.projects.filter(
            (p) => filter === 'ALL' || typesOf(p.type).includes(filter),
          )
          if (projects.length === 0) return null

          return (
            <li
              key={experience.company}
              className="grid gap-6 border-t py-10 first:border-t-0 first:pt-0 md:grid-cols-[13rem_1fr] md:gap-10"
            >
              <div className="md:sticky md:top-24 md:self-start">
                <h2 className="text-xl font-semibold tracking-tight">
                  {experience.company}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  {experience.period}
                </p>
              </div>

              <ul className="flex flex-col divide-y overflow-hidden rounded-2xl border">
                {projects.map((project) => {
                  const id = projectSlug(project.title)
                  const isOpen = open.includes(id)
                  const panelId = `${id}-detail`

                  return (
                    <li key={project.title} id={id} className="scroll-mt-24">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(id)}
                        className="flex w-full items-start gap-4 px-5 py-5 text-left outline-none hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
                      >
                        <span className="mt-0.5 flex shrink-0 gap-1">
                          {typesOf(project.type).map((t) => {
                            const meta = typeMeta[t]
                            if (!meta) return null
                            return (
                              <meta.icon
                                key={t}
                                className={cn('size-5', meta.className)}
                                aria-label={meta.label}
                              />
                            )
                          })}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="font-semibold tracking-tight">
                              {project.title}
                            </span>
                            {project.client && (
                              <span className="text-sm text-muted-foreground">
                                {project.client}
                              </span>
                            )}
                            {project.video && (
                              <span className="inline-flex items-center gap-1 text-sm text-signal">
                                <Play className="size-3" aria-hidden="true" />
                                영상
                              </span>
                            )}
                            {project.contribution !== '100%' && (
                              <span className="text-sm text-muted-foreground">
                                기여도 {project.contribution}
                              </span>
                            )}
                          </span>
                          <span
                            className={cn(
                              'mt-1.5 block text-sm leading-relaxed text-muted-foreground',
                              !isOpen && 'line-clamp-1',
                            )}
                          >
                            {project.description}
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            'mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200',
                            isOpen && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        id={panelId}
                        hidden={!isOpen}
                        className="px-5 pb-6 pl-14"
                      >
                        <dl className="grid gap-5 text-sm sm:grid-cols-2">
                          <div>
                            <dt className="font-medium">맡은 일</dt>
                            <dd className="mt-2">
                              <ul className="space-y-1.5 text-muted-foreground">
                                {project.responsibilities.map((task) => (
                                  <li key={task} className="flex gap-2.5">
                                    <span
                                      className="mt-2 size-1 shrink-0 rounded-full bg-foreground/40"
                                      aria-hidden="true"
                                    />
                                    {task}
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                          <div>
                            <dt className="font-medium">기술 스택</dt>
                            <dd className="mt-2 flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => (
                                <Badge key={tech} variant="outline">
                                  {tech}
                                </Badge>
                              ))}
                            </dd>
                          </div>
                        </dl>
                        {project.video && (
                          <p className="mt-5 text-sm text-muted-foreground">
                            <a
                              href={project.video.url}
                              target="_blank"
                              rel="noreferrer"
                              className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-signal px-3.5 py-1.5 font-medium text-background outline-none hover:bg-signal/85 focus-visible:ring-3 focus-visible:ring-ring/50"
                            >
                              <Play className="size-3.5 fill-current" aria-hidden="true" />
                              영상 보기
                              <span className="sr-only">(유튜브, 새 창)</span>
                            </a>
                            {project.video.note}
                          </p>
                        )}
                        {project.video && (
                          <p className="mt-2 text-sm text-muted-foreground">
                            영상 링크:{' '}
                            <a
                              href={project.video.url}
                              target="_blank"
                              rel="noreferrer"
                              className="break-all underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                            >
                              {project.video.url}
                              <span className="sr-only">(유튜브, 새 창)</span>
                            </a>
                          </p>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
