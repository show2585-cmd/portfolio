import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { agents } from '@/features/agents/data'
import type { Agent } from '@/types'

interface Entry {
  id: number
  command: string
  output: ReactNode
}

const boundaryGroups = [
  { key: 'always' as const, mark: '✓', label: '항상 수행', className: 'text-emerald-400' },
  { key: 'confirm' as const, mark: '?', label: '먼저 확인', className: 'text-amber-300' },
  { key: 'never' as const, mark: '✗', label: '절대 금지', className: 'text-red-400' },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-3">
      <p className="text-screen-foreground/50">{title}</p>
      <div className="pl-4">{children}</div>
    </div>
  )
}

function AgentSpec({ agent }: { agent: Agent }) {
  return (
    <div>
      <p>
        <span className="font-semibold text-signal">{agent.name}</span>
        <span className="text-screen-foreground/60"> : {agent.description}</span>
      </p>
      <Section title="persona">
        {agent.persona.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </Section>
      <Section title="knowledge">
        <p className="flex flex-wrap gap-x-4">
          {agent.knowledge.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
      </Section>
      <Section title="boundary">
        {boundaryGroups.map((group) => (
          <div key={group.key} className="mt-1 first:mt-0">
            <p className={group.className}>{group.label}</p>
            {agent.boundary[group.key].map((rule) => (
              <p key={rule} className="pl-4">
                <span className={group.className} aria-hidden="true">
                  {group.mark}
                </span>{' '}
                {rule}
              </p>
            ))}
          </div>
        ))}
      </Section>
    </div>
  )
}

function run(input: string): ReactNode | null {
  const command = input.trim()
  if (command === 'help') {
    return (
      <div>
        <p>ls          에이전트 목록 보기</p>
        <p>@이름       에이전트 정의 보기 (예: @dev-agent)</p>
        <p>clear       화면 지우기</p>
      </div>
    )
  }
  if (command === 'ls') {
    return (
      <div>
        {agents.map((agent) => (
          <p key={agent.handle}>
            <span className="inline-block w-44 text-signal">{agent.handle}</span>
            <span className="text-screen-foreground/70">{agent.description}</span>
          </p>
        ))}
      </div>
    )
  }
  const agent = agents.find((a) => a.handle === command || a.name === command)
  if (agent) return <AgentSpec agent={agent} />
  return (
    <p className="text-red-400">
      명령을 찾을 수 없습니다: {command}. help를 입력하면 사용할 수 있는 명령이 나옵니다.
    </p>
  )
}

export function AgentTerminal() {
  const [entries, setEntries] = useState<Entry[]>(() => [
    { id: 0, command: 'ls', output: run('ls') },
    { id: 1, command: agents[0].handle, output: run(agents[0].handle) },
  ])
  const [value, setValue] = useState('')
  const nextId = useRef(2)
  const logRef = useRef<HTMLDivElement>(null)

  const initialEntries = useRef(entries)

  // 첫 화면은 ls 결과부터 보이도록 하고, 이후 명령 실행 시에만 아래로 스크롤
  useEffect(() => {
    if (entries === initialEntries.current) return
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [entries])

  function execute(command: string) {
    const trimmed = command.trim()
    if (!trimmed) return
    if (trimmed === 'clear') {
      setEntries([])
      return
    }
    setEntries((prev) => [
      ...prev,
      { id: nextId.current++, command: trimmed, output: run(trimmed) },
    ])
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    execute(value)
    setValue('')
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">바로 실행</span>
        {agents.map((agent) => (
          <button
            key={agent.handle}
            type="button"
            onClick={() => execute(agent.handle)}
            className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground transition-colors outline-none hover:border-foreground/40 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {agent.handle}
          </button>
        ))}
      </div>

      <div
        className="mt-4 overflow-hidden rounded-2xl bg-screen font-mono text-[0.8rem] leading-relaxed text-screen-foreground ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-signal"
      >
        <div className="border-b border-screen-foreground/10 px-5 py-2.5 text-xs text-screen-foreground/50">
          ~/portfolio/agents
        </div>

        <div
          ref={logRef}
          role="log"
          aria-label="에이전트 터미널 출력"
          className="h-[28rem] overflow-y-auto px-5 py-4"
        >
          {entries.map((entry) => (
            <div key={entry.id} className="mb-5">
              <p>
                <span className="text-signal" aria-hidden="true">
                  ${' '}
                </span>
                {entry.command}
              </p>
              <div className="mt-1">{entry.output}</div>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <span className="text-signal" aria-hidden="true">
              $
            </span>
            <label htmlFor="agent-terminal-input" className="sr-only">
              명령 입력. help를 입력하면 사용할 수 있는 명령이 나옵니다.
            </label>
            <input
              id="agent-terminal-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="@dev-agent 또는 help 입력"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent caret-signal outline-none placeholder:text-screen-foreground/35"
            />
          </form>
        </div>
      </div>
    </div>
  )
}
