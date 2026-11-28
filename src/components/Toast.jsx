import { useEffect } from 'react'
import { useMarket } from '../store/useMarket'

export default function Toast() {
  const notice = useMarket((s) => s.notice)
  const clearNotice = useMarket((s) => s.clearNotice)
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(clearNotice, 3500)
    return () => clearTimeout(t)
  }, [notice?.id])
  if (!notice) return null
  return <div className={`toast ${notice.type}`}>{notice.type === 'ok' ? '✅' : '⚠️'} {notice.msg}</div>
}