


// import { useMarket, useMe } from '../store/useMarket'
// import { fmt, pct, num } from '../lib/format'
// import Sparkline from './Sparkline'

// export default function GoatDetail({ breedId, onTrade, onBack }) {
//   const b = useMarket((s) => s.breeds.find((x) => x.id === breedId))
//   const me = useMe()
//   const open = useMarket((s) => s.marketOpen)
//   if (!b) return null

//   const h = me?.holdings?.[breedId]
//   const isTrader = !!me
//   const chg = ((b.price - b.prevClose) / b.prevClose) * 100
//   const hi = Math.max(...b.history.map((d) => d.p))
//   const lo = Math.min(...b.history.map((d) => d.p))
//   const owned = h?.qty || 0
//   const herdCap = b.price * (b.supply + owned)
//   const pnl = h ? (b.price - h.avg) * h.qty : 0

//   return (
//     <div className="card detail">
//       <button className="back" onClick={onBack}>← Back to market</button>
//       <div className="detail-head" >{b.pinned && <span className="badge WARN">📌 PINNED</span>}
//         <div>
//           <h2>{b.name} <span className="sym">{b.symbol}</span></h2>
//           <p className="muted">{b.origin} · {b.note}</p>
//         </div>
//         {b.paused && <span className="badge WARN">HALTED</span>}
//       </div>
//       <div className="price-line">
//         <span className="price-big">{fmt(b.price)}</span>
//         <span className={`chg ${chg >= 0 ? 'up' : 'down'}`}>{pct(chg)} today</span>
//       </div>
//       <div className="chart-wrap"><Sparkline data={b.history} height={190} strokeWidth={2.4} /></div>
//       <div className="stats">
//         <div className="stat"><span className="k">Day high</span><span className="v">{fmt(hi)}</span></div>
//         <div className="stat"><span className="k">Day low</span><span className="v">{fmt(lo)}</span></div>
//         <div className="stat"><span className="k">Market supply</span><span className="v">{num(b.supply)}</span></div>
//         <div className="stat"><span className="k">Demand index</span><span className="v">×{b.demand.toFixed(2)}</span></div>
//         <div className="stat"><span className="k">Herd cap</span><span className="v">{fmt(herdCap, 0)}</span></div>
//         <div className="stat"><span className="k">Your holding</span><span className="v">{owned}{owned ? ` @ ${fmt(h.avg)}` : ''}</span></div>
//         <div className="stat"><span className="k">Unrealised P&L</span><span className={`v ${pnl >= 0 ? 'up' : 'down'}`}>{owned ? fmt(pnl) : '—'}</span></div>
//       </div>
//       {isTrader ? (
//         <div className="trade-row">
//           <button className="btn primary" disabled={!open || b.paused} onClick={() => onTrade(b.id, 'BUY')}>Buy</button>
//           <button className="btn sell" disabled={!open || b.paused || owned === 0} onClick={() => onTrade(b.id, 'SELL')}>Sell</button>
//         </div>
//       ) : (
//         <p className="muted small">👁 Admin view — login as a trader to buy &amp; sell.</p>
//       )}
//       {!open && <p className="muted small" style={{ marginTop: 8 }}>Market is closed — trading resumes when admin opens it.</p>}
//     </div>
//   )
// }


import { useMarket, useMe } from '../store/useMarket'
import { fmt, pct, num } from '../lib/format'
import Sparkline from './Sparkline'

export default function GoatDetail({ breedId, onTrade, onBack }) {
  const b = useMarket((s) => s.breeds.find((x) => x.id === breedId))
  const me = useMe()
  const open = useMarket((s) => s.marketOpen)
  if (!b) return null

  const weight = Number(b.weightKg) || 25
  const h = me?.holdings?.[breedId]
  const isTrader = !!me
  const chg = ((b.price - b.prevClose) / b.prevClose) * 100
  const hi = Math.max(...b.history.map((d) => d.p))
  const lo = Math.min(...b.history.map((d) => d.p))
  const owned = h?.qty || 0
  const herdCap = b.price * (b.supply + owned)
  const pnl = h ? (b.price - h.avg) * owned : 0

  return (
    <div className="card detail">
      <button className="back" onClick={onBack}>← Back to market</button>
      <div className="detail-head">
        <div>
          <h2>{b.name} <span className="sym">{b.symbol}</span></h2>
          <p className="muted">{b.origin} · {b.note}</p>
        </div>
        <div>
          {b.paused && <span className="badge WARN">HALTED</span>}
          {b.pinned && <span className="badge WARN">📌 PINNED</span>}
        </div>
      </div>
      <div className="price-line">
        <span className="price-big">{fmt(b.price)}</span>
        <span className="muted small">/ kg · 1 goat ≈ {fmt(b.price * weight)}</span>
        <span className={`chg ${chg >= 0 ? 'up' : 'down'}`}>{pct(chg)} today</span>
      </div>
      <div className="chart-wrap"><Sparkline data={b.history} height={190} strokeWidth={2.4} /></div>
      <div className="stats">
        <div className="stat"><span className="k">Goat weight</span><span className="v">{weight} kg</span></div>
        <div className="stat"><span className="k">Supply</span><span className="v">{num(b.supply)} kg ≈ {Math.floor(b.supply / weight)} goats</span></div>
        <div className="stat"><span className="k">Day high</span><span className="v">{fmt(hi)}</span></div>
        <div className="stat"><span className="k">Day low</span><span className="v">{fmt(lo)}</span></div>
        <div className="stat"><span className="k">Demand index</span><span className="v">×{Number(b.demand).toFixed(2)}</span></div>
        <div className="stat"><span className="k">Herd cap</span><span className="v">{fmt(herdCap, 0)}</span></div>
        <div className="stat"><span className="k">Your holding</span>
          <span className="v">{owned} kg{owned ? ` ≈ ${(owned / weight).toFixed(1)} goats` : ''}</span></div>
        <div className="stat"><span className="k">Avg cost</span><span className="v">{owned ? `${fmt(h.avg)}/kg` : '—'}</span></div>
        <div className="stat"><span className="k">Unrealised P&L</span><span className={`v ${pnl >= 0 ? 'up' : 'down'}`}>{owned ? fmt(pnl) : '—'}</span></div>
      </div>
      {isTrader ? (
        <div className="trade-row">
          <button className="btn primary" disabled={!open || b.paused} onClick={() => onTrade(b.id, 'BUY')}>Buy (kg)</button>
          <button className="btn sell" disabled={!open || b.paused || owned === 0} onClick={() => onTrade(b.id, 'SELL')}>Sell (kg)</button>
        </div>
      ) : (
        <p className="muted small">👁 Admin view — login as a trader to buy &amp; sell.</p>
      )}
      {!open && <p className="muted small" style={{ marginTop: 8 }}>Market is closed — trading resumes when admin opens it.</p>}
    </div>
  )
}