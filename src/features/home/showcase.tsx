import { useRef, useState, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { experiences } from '@/features/projects/data'
import { projectSlug } from '@/features/projects/slug'
import { formatTime, parseYouTube } from '@/features/projects/youtube'

const featured = experiences
  .flatMap((experience) => experience.projects)
  .filter((project) => project.video)
  .map((project) => ({ project, ...parseYouTube(project.video!.url) }))

export function Showcase() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const current = featured[index]

  if (!current) return null

  // 포인터 위치에 따라 카드를 기울이고 반사광을 이동 (모션 줄이기 설정 시 CSS에서 무시)
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current
    if (!card || event.pointerType !== 'mouse') return
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    card.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
    card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
    card.style.setProperty('--gx', `${x * 100}%`)
    card.style.setProperty('--gy', `${y * 100}%`)
  }

  function resetTilt() {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  function select(i: number) {
    setIndex(i)
    setPlaying(false)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.75fr_1fr]">
      <div
        ref={cardRef}
        onPointerMove={playing ? undefined : handlePointerMove}
        onPointerLeave={resetTilt}
        className="group/card relative aspect-video overflow-hidden rounded-2xl bg-screen shadow-[0_24px_60px_-28px] shadow-screen/60 ring-1 ring-foreground/10 transition-transform duration-300 ease-out motion-safe:[transform:perspective(1200px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
      >
        {playing ? (
          <iframe
            key={current.project.title}
            src={`https://www.youtube-nocookie.com/embed/${current.id}?start=${current.start}&autoplay=1&rel=0`}
            title={`${current.project.title} 현장 영상`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${current.project.title} 영상 ${formatTime(current.start)}부터 재생`}
            className="group absolute inset-0 text-left text-screen-foreground outline-none focus-visible:ring-3 focus-visible:ring-signal focus-visible:ring-inset"
          >
            <img
              key={current.project.title}
              src={`https://i.ytimg.com/vi/${current.id}/maxresdefault.jpg`}
              alt=""
              className="absolute inset-0 size-full object-cover transition-[scale] duration-700 animate-in fade-in zoom-in-110 group-hover:scale-[1.03] motion-reduce:animate-none motion-reduce:transition-none"
            />
            <span
              className="absolute inset-0 bg-linear-to-t from-screen via-screen/55 to-screen/20"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 motion-reduce:hidden"
              style={{
                background:
                  'radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), color-mix(in oklch, white 18%, transparent), transparent 45%)',
              }}
              aria-hidden="true"
            />
            <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-signal shadow-lg transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none sm:size-20">
              <Play className="ml-1 size-6 fill-current text-background sm:size-7" />
            </span>
            <span
              key={current.project.title}
              className="absolute inset-x-0 bottom-0 p-5 animate-in fade-in slide-in-from-bottom-3 duration-500 motion-reduce:animate-none sm:p-6"
            >
              <span className="block text-sm text-screen-foreground/70">
                {formatTime(current.start)}부터 재생
              </span>
              <span className="mt-1 block text-xl font-semibold tracking-tight sm:text-2xl">
                {current.project.title}
              </span>
            </span>
          </button>
        )}
      </div>

      <ul className="flex flex-col gap-2" aria-label="영상 프로젝트 선택">
        {featured.map(({ project, start }, i) => {
          const isActive = i === index
          return (
            <li key={project.title}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => select(i)}
                className={cn(
                  'w-full rounded-xl border px-4 py-3.5 text-left transition-colors outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50',
                  isActive && 'border-signal bg-signal/5 hover:bg-signal/5',
                )}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold tracking-tight">{project.title}</span>
                  <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                    {formatTime(start)}~
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </span>
              </button>
            </li>
          )
        })}
        <li className="mt-1 px-1 text-sm leading-relaxed text-muted-foreground">
          {current.project.video!.note}{' '}
          <Link
            to={`/projects#${projectSlug(current.project.title)}`}
            className="inline-flex items-center gap-0.5 font-medium text-foreground underline-offset-4 hover:underline"
          >
            맡은 일 보기
            <ArrowUpRight className="size-3.5" />
          </Link>
        </li>
      </ul>
    </div>
  )
}
