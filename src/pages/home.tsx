import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { siteConfig } from '@/lib/site-config'
import { experiences } from '@/features/projects/data'
import { projectSlug } from '@/features/projects/slug'
import { Showcase } from '@/features/home/showcase'

const allProjects = experiences.flatMap((experience) => experience.projects)

// 영상은 없지만 면접에서 보여주고 싶은 프로젝트
const notableTitles = [
  '필라코리아 세계우표전시회',
  '제네시스 CMS',
  '삼성닷컴 운영 (Samsung.com)',
  '광고자율심의기구 시스템 마이그레이션',
]
const notable = notableTitles
  .map((title) => allProjects.find((project) => project.title === title))
  .filter((project) => project !== undefined)

export default function Home() {
  const facts = [
    { label: '경력', value: '5년 9개월' },
    { label: '실무 프로젝트', value: `${allProjects.length}개` },
    { label: '우수사원상', value: '2회 수상' },
  ]

  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 pb-24 sm:pt-20">
      <section className="animate-in fade-in duration-700 fill-mode-both motion-reduce:animate-none">
        <div className="flex items-center gap-5">
          <img
            src="/profile-320.jpg"
            alt={`${siteConfig.name} 프로필 일러스트`}
            width={160}
            height={160}
            className="size-20 shrink-0 rounded-full object-cover object-[50%_25%] ring-1 ring-foreground/10 sm:size-24"
          />
          <div>
            <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="mt-1.5 text-muted-foreground">{siteConfig.role}</p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-2xl font-medium tracking-tight sm:text-3xl">
              {siteConfig.tagline.split(' ').map((word, i) => (
                <Fragment key={i}>
                  <span
                    className="inline-block motion-safe:animate-[word-rise_700ms_cubic-bezier(0.2,0.7,0.2,1)_both]"
                    style={{ animationDelay: `${200 + i * 90}ms` }}
                  >
                    {word}
                  </span>{' '}
                </Fragment>
              ))}
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              {siteConfig.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button
              render={<Link to="/projects" />}
              size="lg"
              className="h-11 rounded-full px-6"
            >
              프로젝트 보기
              <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
            </Button>
            <Button
              render={<Link to="/agents" />}
              variant="outline"
              size="lg"
              className="h-11 rounded-full px-6"
            >
              AI 에이전트 보기
              <ArrowUpRight className="transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
            </Button>
          </div>
        </div>

        <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-y py-5 text-sm">
          {facts.map((fact) => (
            <div key={fact.label} className="flex gap-2">
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="font-medium tabular-nums">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="career-title" className="mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="career-title" className="text-2xl font-semibold tracking-tight">
            경력
          </h2>
          <Link
            to="/projects"
            className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            회사별 프로젝트 보기
          </Link>
        </div>
        <ol className="mt-6 border-t">
          {experiences.map((experience) => (
            <li
              key={experience.company}
              className="grid gap-x-8 gap-y-1 border-b py-4 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline"
            >
              <span className="text-sm text-muted-foreground tabular-nums">
                {experience.period}
              </span>
              <span className="min-w-0">
                <span className="font-semibold tracking-tight">
                  {experience.company}
                </span>
                <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                  {experience.summary}
                </span>
              </span>
              <span className="text-sm text-muted-foreground tabular-nums">
                프로젝트 {experience.projects.length}개
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="showcase-title" className="mt-16">
        <h2 id="showcase-title" className="text-2xl font-semibold tracking-tight">
          현장에서 실제로 돌아간 작업
        </h2>
        <p className="mt-2 text-muted-foreground">
          팝업스토어와 전시·행사 현장에서 관람객이 직접 체험한 키오스크입니다. 제가
          만든 구간부터 재생됩니다.
        </p>
        <div className="scroll-reveal mt-8">
          <Showcase />
        </div>
      </section>

      <section aria-labelledby="notable-title" className="mt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="notable-title" className="text-2xl font-semibold tracking-tight">
            그 외 주요 프로젝트
          </h2>
          <Link
            to="/projects"
            className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            전체 {allProjects.length}개 프로젝트 보기
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {notable.map((project) => (
            <li key={project.title} className="scroll-reveal border-t">
              <Link
                to={`/projects#${projectSlug(project.title)}`}
                className="group block py-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="bg-linear-to-r from-signal to-signal bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 font-semibold tracking-tight transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px] motion-reduce:transition-none">
                    {project.title}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </span>
                {project.client && (
                  <span className="mt-0.5 block text-sm text-muted-foreground">
                    {project.client}
                  </span>
                )}
                <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
