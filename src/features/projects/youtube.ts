// youtu.be/ID?t=165 · youtube.com/watch?v=ID&t=467s 형태에서 영상 id와 시작 초를 추출
export function parseYouTube(url: string) {
  const parsed = new URL(url)
  const id =
    parsed.hostname === 'youtu.be'
      ? parsed.pathname.slice(1)
      : (parsed.searchParams.get('v') ?? '')
  const start = parseInt(parsed.searchParams.get('t') ?? '0', 10)
  return { id, start }
}

export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
