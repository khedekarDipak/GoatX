import { useMemo, useState } from 'react'
import { useMarket } from '../store/useMarket'
import { fmt, pct } from '../lib/format'
import Sparkline from './Sparkline'

export default function MarketList({ selected, onSelect }) {
  const breeds = useMarket((s) => s.breeds)
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('default')
  const chg = (b) => ((b.price - b.prevClose) / b.prevClose) * 100

  const rows = useMemo(() => {
    const arr = breeds.filter((b) => `${b.symbol} ${b.name}`.toLowerCase().includes(q.trim().toLowerCase()))
    if (sort === 'gainers') arr.sort((a, b) => chg(b) - chg(a))
    else if (sort === 'losers') arr.sort((a, b) => chg(a) - chg(b))
    return arr
  }, [breeds, q, sort])

  return (
    <div className="card list">
      <div className="list-head">
        <h2>Market Watch</h2>
        <span className="muted">{rows.length} of {breeds.length} breeds</span>
      </div>
      <div className="search-row">
        <input placeholder="Search breed…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Default</option>
          <option value="gainers">Top gainers</option>
          <option value="losers">Top losers</option>
        </select>
      </div>
      {rows.map((b) => (
        <button key={b.id} className={`row ${selected === b.id ? 'active' : ''}`} onClick={() => onSelect(b.id)}>
          <div className="row-id">
            {/* <span className="sym">{b.symbol}{b.paused && <em className="halt"> · halted</em>}</span> */}
            <span className="sym">
  {b.symbol}
  {b.paused && <em className="halt"> · halted</em>}
  {b.pinned && <em className="pin"> · 📌</em>}
</span>
            <span className="name">{b.name} · {b.weightKg} kg/goat</span>
          </div>
          <Sparkline data={b.history} height={34} className="row-spark" />
          <div className="row-price">
            <strong>{fmt(b.price)}</strong>
            <span className={`chg ${chg(b) >= 0 ? 'up' : 'down'}`}>{pct(chg(b))}</span>
          </div>
        </button>
      ))}
    </div>
  )
}