// import { useMarket, useMe } from '../store/useMarket'
// import { useFarm } from '../store/useFarm'
// import { fmt, pct } from '../lib/format'

// export default function Portfolio() {
//   const breeds = useMarket((s) => s.breeds)
//   const lots = useFarm((s) => s.lots)
//   const investments = useFarm((s) => s.investments)
//   const me = useMe()

//   if (!me) {
//     return <div className="card"><p className="muted">👑 You are logged in as Admin — farm portfolios belong to trader accounts.</p></div>
//   }

//   /* payout rate = lot's fixed rate, else live breed price (admin controls) */
//   const rateFor = (f) => {
//     const lot = lots.find((l) => l.id === f.lotId)
//     if (lot && lot.payoutRate != null) return lot.payoutRate
//     return breeds.find((b) => b.id === f.breedId)?.price ?? 0
//   }

//   const myFarms = (investments || [])
//     .filter((f) => f.userId === me.id)
//     .map((f) => {
//       const rate = rateFor(f)
//       return { ...f, rate, projected: Math.round(f.matureWeight * rate * f.qty) }
//     })

//   const active = myFarms.filter((f) => f.status === 'ACTIVE')
//   const booked = myFarms.filter((f) => f.status === 'SOLD')

//   /* ---- farm KPIs ---- */
//   const invested = active.reduce((a, f) => a + f.cost, 0)
//   const currentValue = active.reduce((a, f) => a + f.projected, 0)
//   const unrealised = currentValue - invested
//   const unrealisedPct = invested ? (unrealised / invested) * 100 : 0
//   const realised = booked.reduce((a, f) => a + (f.pnl || 0), 0)
//   const total = realised + unrealised

//   return (
//     <div className="portfolio">
//       <div className="cards-row">
//         <div className="card kpi"><span className="k">Wallet</span><span className="v">{fmt(me.funds, 0)}</span></div>
//         <div className="card kpi"><span className="k">Invested (growing)</span><span className="v">{fmt(invested, 0)}</span></div>
//         <div className="card kpi"><span className="k">Current value</span><span className="v">{fmt(currentValue, 0)}</span></div>
//         <div className="card kpi">
//           <span className="k">Unrealised P&L</span>
//           <span className={`v ${unrealised >= 0 ? 'up' : 'down'}`}>{fmt(unrealised, 0)} <small>{pct(unrealisedPct)}</small></span>
//         </div>
//         <div className="card kpi">
//           <span className="k">Realised P&L (booked)</span>
//           <span className={`v ${realised >= 0 ? 'up' : 'down'}`}>{fmt(realised, 0)}</span>
//         </div>
//         <div className="card kpi">
//           <span className="k">Total P&L</span>
//           <span className={`v ${total >= 0 ? 'up' : 'down'}`}>{fmt(total, 0)}</span>
//         </div>
//       </div>

//       <div className="card" style={{ marginTop: 14 }}>
//         <div className="list-head"><h2>🐐 Growing investments</h2><span className="muted">{active.length} lots</span></div>
//         {active.length === 0 && <p className="muted">Nothing growing yet — invest in the 🚜 Farm tab.</p>}
//         {active.map((f) => {
//           const total = Math.max(f.maturesAt - f.purchasedAt, 1)
//           const gone = Date.now() - f.purchasedAt
//           const progress = Math.min(100, Math.max(0, Math.round((gone / total) * 100)))
//           const currentW = (f.startWeight + (f.matureWeight - f.startWeight) * Math.min(1, gone / total)).toFixed(1)
//           const matured = Date.now() >= f.maturesAt
//           const daysLeft = Math.max(0, Math.ceil((f.maturesAt - Date.now()) / 86400000))
//           const pnl = f.projected - f.cost
//           return (
//             <div key={f.id} className="holding">
//               <div className="row-id">
//                 <span className="sym">{f.title}</span>
//                 <span className="name">{f.qty} goats · {currentW}/{f.matureWeight} kg · {fmt(f.rate)}/kg</span>
//               </div>
//               <div className="holding-mid">
//                 <strong>{fmt(f.projected, 0)}</strong>
//                 <span className={`chg ${pnl >= 0 ? 'up' : 'down'}`}>{fmt(pnl, 0)} ({pct(f.cost ? (pnl / f.cost) * 100 : 0)})</span>
//               </div>
//               <div style={{ minWidth: 170, flex: 1 }}>
//                 <div className="progress-bar"><div style={{ width: `${progress}%` }} /></div>
//                 <span className="muted small">{matured ? 'Matured — sell in 🚜 Farm tab' : `${daysLeft} days to maturity`}</span>
//               </div>
//             </div>
//           )
//         })}
//       </div>

//       <div className="card" style={{ marginTop: 14 }}>
//         <div className="list-head"><h2>✅ Booked farm trades (old)</h2>
//           <span className="muted">{booked.length} sold · realised {fmt(realised, 0)}</span></div>
//         {booked.length === 0 && <p className="muted">No booked profits yet — realised P&L appears here after selling matured goats.</p>}
//         {booked.length > 0 && (
//           <div className="table-scroll">
//             <table className="table">
//               <thead><tr><th>Lot</th><th>Goats</th><th>Cost</th><th>Sold @</th><th>Payout</th><th>P&L</th><th>When</th></tr></thead>
//               <tbody>
//                 {booked.map((f) => (
//                   <tr key={f.id}>
//                     <td><span className="sym">{f.title}</span></td>
//                     <td>{f.qty}</td>
//                     <td>{fmt(f.cost, 0)}</td>
//                     <td>{fmt(f.soldRate || f.rate)}/kg</td>
//                     <td>{fmt(f.payout, 0)}</td>
//                     <td className={f.pnl >= 0 ? 'up' : 'down'}>{fmt(f.pnl, 0)}</td>
//                     <td className="muted">{f.soldAt ? new Date(f.soldAt).toLocaleString('en-IN') : '—'}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

import { useMarket, useMe } from '../store/useMarket'
import { useFarm } from '../store/useFarm'
import { fmt, pct } from '../lib/format'

export default function Portfolio() {
  const investments = useFarm((s) => s.investments)
  const me = useMe()

  if (!me) {
    return <div className="card"><p className="muted">👑 You are logged in as Admin — farm portfolios belong to trader accounts.</p></div>
  }

  const myFarms = (investments || []).filter((f) => f.userId === me.id)
  const active = myFarms.filter((f) => f.status === 'ACTIVE')
  const booked = myFarms.filter((f) => f.status === 'SOLD')

  /* ---- farm KPIs ---- */
  const invested = active.reduce((a, f) => a + f.cost, 0)
  const currentValue = active.reduce((a, f) => a + Math.round(f.matureWeight * f.sellRate * f.qty), 0)
  const unrealised = currentValue - invested
  const unrealisedPct = invested ? (unrealised / invested) * 100 : 0
  const realised = booked.reduce((a, f) => a + (f.pnl || 0), 0)
  const total = realised + unrealised

  return (
    <div className="portfolio">
      <div className="cards-row">
        <div className="card kpi"><span className="k">Wallet</span><span className="v">{fmt(me.funds, 0)}</span></div>
        <div className="card kpi"><span className="k">Invested (growing)</span><span className="v">{fmt(invested, 0)}</span></div>
        <div className="card kpi"><span className="k">Current value</span><span className="v">{fmt(currentValue, 0)}</span></div>
        <div className="card kpi">
          <span className="k">Unrealised P&L</span>
          <span className={`v ${unrealised >= 0 ? 'up' : 'down'}`}>{fmt(unrealised, 0)} <small>{pct(unrealisedPct)}</small></span>
        </div>
        <div className="card kpi">
          <span className="k">Realised P&L (booked)</span>
          <span className={`v ${realised >= 0 ? 'up' : 'down'}`}>{fmt(realised, 0)}</span>
        </div>
        <div className="card kpi">
          <span className="k">Total P&L</span>
          <span className={`v ${total >= 0 ? 'up' : 'down'}`}>{fmt(total, 0)}</span>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="list-head"><h2>🐐 Growing investments</h2><span className="muted">{active.length} lots</span></div>
        {active.length === 0 && <p className="muted">Nothing growing yet — invest in the 🚜 Farm tab.</p>}
        {active.map((f) => {
          const total = Math.max(f.maturesAt - f.purchasedAt, 1)
          const gone = Date.now() - f.purchasedAt
          const progress = Math.min(100, Math.max(0, Math.round((gone / total) * 100)))
          const currentW = (f.startWeight + (f.matureWeight - f.startWeight) * Math.min(1, gone / total)).toFixed(1)
          const matured = Date.now() >= f.maturesAt
          const daysLeft = Math.max(0, Math.ceil((f.maturesAt - Date.now()) / 86400000))
          const projected = Math.round(f.matureWeight * f.sellRate * f.qty)
          const pnl = projected - f.cost
          return (
            <div key={f.id} className="holding">
              <div className="row-id">
                <span className="sym">{f.title}</span>
                <span className="name">{f.qty} goats · {currentW}/{f.matureWeight} kg · sell {fmt(f.sellRate)}/kg</span>
              </div>
              <div className="holding-mid">
                <strong>{fmt(projected, 0)}</strong>
                <span className={`chg ${pnl >= 0 ? 'up' : 'down'}`}>{fmt(pnl, 0)} ({pct(f.cost ? (pnl / f.cost) * 100 : 0)})</span>
              </div>
              <div style={{ minWidth: 170, flex: 1 }}>
                <div className="progress-bar"><div style={{ width: `${progress}%` }} /></div>
                <span className="muted small">{matured ? 'Matured — sell in 🚜 Farm tab' : `${daysLeft} days to maturity`}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="list-head"><h2>✅ Booked farm trades (old)</h2>
          <span className="muted">{booked.length} sold · realised {fmt(realised, 0)}</span></div>
        {booked.length === 0 && <p className="muted">No booked profits yet — realised P&L appears here after selling matured goats.</p>}
        {booked.length > 0 && (
          <div className="table-scroll">
            <table className="table">
              <thead><tr><th>Lot</th><th>Goats</th><th>Cost</th><th>Sold @</th><th>Payout</th><th>P&L</th><th>When</th></tr></thead>
              <tbody>
                {booked.map((f) => (
                  <tr key={f.id}>
                    <td><span className="sym">{f.title}</span></td>
                    <td>{f.qty}</td>
                    <td>{fmt(f.cost, 0)}</td>
                    <td>{fmt(f.soldRate || f.sellRate)}/kg</td>
                    <td>{fmt(f.payout, 0)}</td>
                    <td className={f.pnl >= 0 ? 'up' : 'down'}>{fmt(f.pnl, 0)}</td>
                    <td className="muted">{f.soldAt ? new Date(f.soldAt).toLocaleString('en-IN') : '—'}</td>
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