// 프로젝트 제목을 앵커 id로 변환 (/projects#id 딥링크용)
export function projectSlug(title: string) {
  return title.replace(/[()]/g, '').trim().replace(/\s+/g, '-')
}
