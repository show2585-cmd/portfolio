import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// 페이지 이동 시 최상단으로 스크롤 (#해시 딥링크는 각 페이지에서 해당 위치로 스크롤)
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
