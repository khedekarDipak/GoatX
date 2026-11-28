import { useMarket } from '../store/useMarket'
import { pct } from '../lib/format'
import Sparkline from './Sparkline'

export default function IndexStrip() {
  const index = useMarket((s) => s.index)
  const hist = useMarket((s) => s.indexHistory)
  const open = useMarket((s) => s.marketOpen)
  const ref = hist[0]?.p || 1000
  const chg = ((index - ref) / ref) * 100
  return (
    <div className="index-strip">
      <div className="index-main">
        <span className="label">GOATY 50 · Herd Index</span>
        <div className="value">{index.toFixed(2)}</div>
        <span className={`chg ${chg >= 0 ? 'up' : 'down'}`}>{pct(chg)} today</span>
      </div>
      <div className="index-spark"><Sparkline data={hist} height={56} /></div>
      <span className={`pill ${open ? 'open' : 'closed'}`}>{open ? '● Live' : '● Closed'}</span>
    </div>
  )
}