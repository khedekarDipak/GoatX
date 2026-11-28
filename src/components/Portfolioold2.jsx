// // import { useMarket } from '../store/useMarket'
// // import { fmt, pct } from '../lib/format'

// // export default function Portfolio({ onTrade }) {
// //   const holdings = useMarket((s) => s.holdings)
// //   const breeds = useMarket((s) => s.breeds)
// //   const funds = useMarket((s) => s.funds)

// //   const entries = Object.entries(holdings).map(([id, h]) => ({ id, h, b: breeds.find((x) => x.id === id) })).filter((e) => e.b)
// //   const invested = entries.reduce((a, e) => a + e.h.avg * e.h.qty, 0)
// //   const current = entries.reduce((a, e) => a + e.b.price * e.h.qty, 0)
// //   const pnl = current - invested
// //   const pnlPct = invested ? (pnl / invested) * 100 : 0

// //   return (
// //     <div className="portfolio">
// //       <div className="cards-row">
// //         <div className="card kpi"><span className="k">Wallet</span><span className="v">{fmt(funds, 0)}</span></div>
// //         <div className="card kpi"><span className="k">Invested</span><span className="v">{fmt(invested, 0)}</span></div>
// //         <div className="card kpi"><span className="k">Current value</span><span className="v">{fmt(current, 0)}</span></div>
// //         <div className="card kpi"><span className="k">Total P&L</span><span className={`v ${pnl >= 0 ? 'up' : 'down'}`}>{fmt(pnl, 0)} <small>{pct(pnlPct)}</small></span></div>
// //       </div>
// //       <div className="card" style={{ marginTop: 14 }}>
// //         <div className="list-head"><h2>Holdings</h2><span className="muted">{entries.length} breeds</span></div>
// //         {entries.length === 0 && <p className="muted">Your farm is empty 🐐 — visit the Market tab and buy your first breed.</p>}
// //         {entries.map((e) => {
// //           const epnl = (e.b.price - e.h.avg) * e.h.qty
// //           const epct = e.h.avg ? ((e.b.price - e.h.avg) / e.h.avg) * 100 : 0
// //           return (
// //             <div key={e.id} className="holding">
// //               <div className="row-id">
// //                 <span className="sym">{e.b.symbol}</span>
// //                 <span className="name">{e.h.qty} goats @ {fmt(e.h.avg)}</span>
// //               </div>
// //               <div className="holding-mid">
// //                 <strong>{fmt(e.b.price)}</strong>
// //                 <span className={`chg ${epnl >= 0 ? 'up' : 'down'}`}>{fmt(epnl, 0)} ({pct(epct)})</span>
// //               </div>
// //               <button className="btn outline" onClick={() => onTrade(e.b.id, 'SELL')}>Sell</button>
// //             </div>
// //           )
// //         })}
// //       </div>
// //     </div>
// //   )
// // }


// import { useMarket, useMe } from '../store/useMarket'
// import { fmt, pct } from '../lib/format'

// export default function Portfolio({ onTrade }) {
//   const breeds = useMarket((s) => s.breeds)
//   const me = useMe()

//   if (!me) {
//     return <div className="card"><p className="muted">👑 You are logged in as Admin — portfolios belong to trader accounts.</p></div>
//   }

//   const entries = Object.entries(me.holdings)
//     .map(([id, h]) => ({ id, h, b: breeds.find((x) => x.id === id) }))
//     .filter((e) => e.b)

//   const invested = entries.reduce((a, e) => a + e.h.avg * e.h.qty, 0)
//   const current = entries.reduce((a, e) => a + e.b.price * e.h.qty, 0)
//   const pnl = current - invested
//   const pnlPct = invested ? (pnl / invested) * 100 : 0

//   return (
//     <div className="portfolio">
//       <div className="cards-row">
//         <div className="card kpi"><span className="k">Wallet</span><span className="v">{fmt(me.funds, 0)}</span></div>
//         <div className="card kpi"><span className="k">Invested</span><span className="v">{fmt(invested, 0)}</span></div>
//         <div className="card kpi"><span className="k">Current value</span><span className="v">{fmt(current, 0)}</span></div>
//         <div className="card kpi"><span className="k">Total P&L</span><span className={`v ${pnl >= 0 ? 'up' : 'down'}`}>{fmt(pnl, 0)} <small>{pct(pnlPct)}</small></span></div>
//       </div>
//       <div className="card" style={{ marginTop: 14 }}>
//         <div className="list-head"><h2>{me.name}'s Holdings</h2><span className="muted">{entries.length} breeds</span></div>
//         {entries.length === 0 && <p className="muted">Your farm is empty 🐐 — visit the Market tab and buy your first breed.</p>}
//         {entries.map((e) => {
//           const epnl = (e.b.price - e.h.avg) * e.h.qty
//           const epct = e.h.avg ? ((e.b.price - e.h.avg) / e.h.avg) * 100 : 0
//           return (
//             <div key={e.id} className="holding">
//               <div className="row-id">
//                 <span className="sym">{e.b.symbol}</span>
//                 <span className="name">{e.h.qty} goats @ {fmt(e.h.avg)}</span>
//               </div>
//               <div className="holding-mid">
//                 <strong>{fmt(e.b.price)}</strong>
//                 <span className={`chg ${epnl >= 0 ? 'up' : 'down'}`}>{fmt(epnl, 0)} ({pct(epct)})</span>
//               </div>
//               <button className="btn outline" onClick={() => onTrade(e.b.id, 'SELL')}>Sell</button>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

import { useMarket, useMe } from '../store/useMarket'
import { fmt, pct } from '../lib/format'

export default function Portfolio({ onTrade }) {
  const breeds = useMarket((s) => s.breeds)
  const me = useMe()

  if (!me) {
    return <div className="card"><p className="muted">👑 You are logged in as Admin — portfolios belong to trader accounts.</p></div>
  }

  /* ---------- open positions (unrealised) ---------- */
  const entries = Object.entries(me.holdings)
    .map(([id, h]) => ({ id, h, b: breeds.find((x) => x.id === id) }))
    .filter((e) => e.b)
  const invested = entries.reduce((a, e) => a + e.h.avg * e.h.qty, 0)
  const current = entries.reduce((a, e) => a + e.b.price * e.h.qty, 0)
  const unrealised = current - invested
  const unrealisedPct = invested ? (unrealised / invested) * 100 : 0

  /* ---------- booked trades (realised / old) ---------- */
  const booked = me.orders.filter((o) => o.side === 'SELL' || o.side === 'DELIST')
  const realised = booked.reduce((a, o) => a + (o.pnl || 0), 0)
  const total = realised + unrealised

  return (
    <div className="portfolio">
      <div className="cards-row">
        <div className="card kpi"><span className="k">Wallet</span><span className="v">{fmt(me.funds, 0)}</span></div>
        <div className="card kpi"><span className="k">Invested (open)</span><span className="v">{fmt(invested, 0)}</span></div>
        <div className="card kpi"><span className="k">Current value</span><span className="v">{fmt(current, 0)}</span></div>
        <div className="card kpi">
          <span className="k">Unrealised P&L</span>
          <span className={`v ${unrealised >= 0 ? 'up' : 'down'}`}>{fmt(unrealised, 0)} <small>{pct(unrealisedPct)}</small></span>
        </div>
        <div className="card kpi">
          <span className="k">Realised P&L (old)</span>
          <span className={`v ${realised >= 0 ? 'up' : 'down'}`}>{fmt(realised, 0)}</span>
        </div>
        <div className="card kpi">
          <span className="k">Total P&L</span>
          <span className={`v ${total >= 0 ? 'up' : 'down'}`}>{fmt(total, 0)}</span>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="list-head"><h2>Holdings (open positions)</h2><span className="muted">{entries.length} breeds</span></div>
        {entries.length === 0 && <p className="muted">No open positions 🐐 — buy breeds from the Market tab.</p>}
        {entries.map((e) => {
          const epnl = (e.b.price - e.h.avg) * e.h.qty
          const epct = e.h.avg ? ((e.b.price - e.h.avg) / e.h.avg) * 100 : 0
          return (
            <div key={e.id} className="holding">
              <div className="row-id">
                <span className="sym">{e.b.symbol}</span>
                <span className="name">{e.h.qty} kg ≈ {(e.h.qty / (e.b.weightKg || 25)).toFixed(1)} goats @ {fmt(e.h.avg)}/kg</span>
              </div>
              <div className="holding-mid">
                <strong>{fmt(e.b.price)}</strong>
                <span className={`chg ${epnl >= 0 ? 'up' : 'down'}`}>{fmt(epnl, 0)} ({pct(epct)})</span>
              </div>
              <button className="btn outline" onClick={() => onTrade(e.b.id, 'SELL')}>Sell</button>
            </div>
          )
        })}
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="list-head">
          <h2>Booked trades (old / closed)</h2>
          <span className="muted">{booked.length} trades · realised {fmt(realised, 0)}</span>
        </div>
        {booked.length === 0 && <p className="muted">Nothing booked yet — realised profit &amp; loss appears here after you sell.</p>}
        {booked.length > 0 && (
          <div className="table-scroll">
            <table className="table">
              <thead><tr><th>Side</th><th>Breed</th><th>Qty</th><th>Sell price</th><th>P&L</th><th>When</th></tr></thead>
              <tbody>
                {booked.map((o) => (
                  <tr key={o.id}>
                    <td><span className={`badge ${o.side}`}>{o.side}</span></td>
                    <td><span className="sym">{o.symbol}</span></td>
                    <td>{o.qty}</td>
                    <td>{fmt(o.price)}</td>
                    <td className={o.pnl != null ? (o.pnl >= 0 ? 'up' : 'down') : 'muted'}>
                      {o.pnl != null ? fmt(o.pnl) : '—'}
                    </td>
                    <td className="muted">{new Date(o.time).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}