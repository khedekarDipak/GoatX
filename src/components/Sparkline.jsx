export default function Sparkline({ data, height = 36, color, strokeWidth = 2, className = '' }) {
  const pts = (data || []).map((d) => d.p)
  if (pts.length < 2) return <svg className={className} height={height} width="100%" />
  const min = Math.min(...pts)
  const max = Math.max(...pts)
  const span = max - min || 1
  const step = 100 / (pts.length - 1)
  const line = pts.map((p, i) => `${(i * step).toFixed(2)},${(100 - ((p - min) / span) * 92 - 4).toFixed(2)}`).join(' ')
  const up = pts[pts.length - 1] >= pts[0]
  const stroke = color || (up ? '#0eaa6b' : '#ef4444')
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="none" height={height} width="100%">
      <polygon points={`0,100 ${line} 100,100`} fill={stroke} opacity="0.08" />
      <polyline points={line} fill="none" stroke={stroke} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}