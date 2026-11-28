// import { useState } from 'react'
// import { useMarket } from '../store/useMarket'
// import { useFarm } from '../store/useFarm'
// import { fmt } from '../lib/format'

// /* ---------- user: available lot ---------- */
// function LotCard({ l, balance, onBuy }) {
//   const [qty, setQty] = useState(1)
//   const cost = Math.round(l.startWeight * l.ratePerKg * qty)
//   return (
//     <div className="card lot-card">
//       <div className="list-head">
//         <h3>{l.title}</h3>
//         <span className="muted">{l.remaining}/{l.totalGoats} goats left</span>
//       </div>
//       <div className="stats">
//         <div className="stat"><span className="k">Breed</span><span className="v">{l.breedSymbol}</span></div>
//         <div className="stat"><span className="k">Start weight</span><span className="v">{l.startWeight} kg</span></div>
//         <div className="stat"><span className="k">Mature weight</span><span className="v">{l.matureWeight} kg</span></div>
//         <div className="stat"><span className="k">Lock-in</span><span className="v">{l.months} months</span></div>
//         <div className="stat"><span className="k">Buy rate</span><span className="v">{fmt(l.ratePerKg)}/kg</span></div>
//         <div className="stat"><span className="k">Cost / goat</span><span className="v">{fmt(l.startWeight * l.ratePerKg)}</span></div>
//       </div>
//       <div className="qty-row">
//         <button onClick={() => setQty((v) => Math.max(1, v - 1))}>−</button>
//         <input type="number" min="1" max={l.remaining} value={qty}
//           onChange={(e) => setQty(Math.max(1, Math.min(l.remaining, Math.floor(Number(e.target.value) || 1))))} />
//         <button onClick={() => setQty((v) => Math.min(l.remaining, v + 1))}>+</button>
//         <span className="muted small">goats · {fmt(cost, 0)}</span>
//       </div>
//       <button className="btn primary" disabled={l.remaining === 0} onClick={() => onBuy(l.id, qty)}>
//         {l.remaining === 0 ? 'Sold out' : `Buy ${qty} goat${qty > 1 ? 's' : ''}`}
//       </button>
//     </div>
//   )
// }

// /* ---------- user: my investment ---------- */
// function FarmCard({ f, onSell }) {
//   const total = Math.max(f.maturesAt - f.purchasedAt, 1)
//   const gone = Date.now() - f.purchasedAt
//   const progress = Math.min(100, Math.max(0, Math.round((gone / total) * 100)))
//   const currentW = (f.startWeight + (f.matureWeight - f.startWeight) * Math.min(1, gone / total)).toFixed(1)
//   const matured = Date.now() >= f.maturesAt
//   const daysLeft = Math.max(0, Math.ceil((f.maturesAt - Date.now()) / 86400000))
//   return (
//     <div className="card lot-card">
//       <div className="list-head">
//         <h3>{f.title}</h3>
//         <span className={`badge ${f.status === 'SOLD' ? 'WARN' : matured ? 'BUY' : 'GROW'}`}>
//           {f.status === 'SOLD' ? 'BOOKED' : matured ? 'MATURED' : 'GROWING'}
//         </span>
//       </div>
//       <div className="stats">
//         <div className="stat"><span className="k">Goats</span><span className="v">{f.qty}</span></div>
//         <div className="stat"><span className="k">Weight now</span><span className="v">{currentW} / {f.matureWeight} kg</span></div>
//         <div className="stat"><span className="k">Invested</span><span className="v">{fmt(f.cost, 0)}</span></div>
//         <div className="stat"><span className="k">Sell rate</span><span className="v">{fmt(f.rate)}/kg</span></div>
//         <div className="stat"><span className="k">Value @ maturity</span><span className="v">{fmt(f.projected, 0)}</span></div>
//         <div className="stat"><span className="k">{f.status === 'SOLD' ? 'Booked P&L' : 'Matures'}</span>
//           <span className={`v ${f.status === 'SOLD' ? (f.pnl >= 0 ? 'up' : 'down') : ''}`}>
//             {f.status === 'SOLD' ? fmt(f.pnl, 0) : matured ? 'now' : `${daysLeft} days left`}
//           </span>
//         </div>
//       </div>
//       <div className="progress-bar"><div style={{ width: `${progress}%` }} /></div>
//       {f.status === 'ACTIVE' && (
//         <button className="btn sell" disabled={!matured} onClick={() => onSell(f.id)}>
//           {matured ? `Sell ${f.qty} goats — receive ${fmt(f.projected, 0)}` : '🔒 Locked — sells unlock at maturity'}
//         </button>
//       )}
//     </div>
//   )
// }

// /* ---------- admin: list a lot ---------- */
// function LotForm({ breeds, onAdd }) {
//   const [f, setF] = useState({ breedId: '', title: '', startWeight: 10, matureWeight: 35, rate: 400, payoutRate: '', months: 8, goats: 100 })
//   const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
//   return (
//     <div className="form-grid">
//       <label className="field">Breed
//         <select value={f.breedId} onChange={set('breedId')}>
//           <option value="">Select breed</option>
//           {breeds.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.symbol})</option>)}
//         </select>
//       </label>
//       <label className="field">Title<input value={f.title} onChange={set('title')} placeholder="Sirohi kids — 10 kg batch" /></label>
//       <label className="field">Start weight (kg)<input type="number" value={f.startWeight} onChange={set('startWeight')} /></label>
//       <label className="field">Mature weight (kg)<input type="number" value={f.matureWeight} onChange={set('matureWeight')} /></label>
//       <label className="field">Buy rate (₹/kg)<input type="number" value={f.rate} onChange={set('rate')} /></label>
//       <label className="field">Payout ₹/kg (0 = market)<input type="number" value={f.payoutRate} onChange={set('payoutRate')} /></label>
//       <label className="field">Lock-in (months)<input type="number" value={f.months} onChange={set('months')} /></label>
//       <label className="field">Goats in lot<input type="number" value={f.goats} onChange={set('goats')} /></label>
//       <button className="btn primary" onClick={() => onAdd(f)}>List lot</button>
//     </div>
//   )
// }

// /* ---------- admin: lots table ---------- */
// function LotsTable({ lots, onPayout, onToggle }) {
//   if (lots.length === 0) return <p className="muted">No lots yet.</p>
//   return (
//     <div className="table-scroll">
//       <table className="table">
//         <thead><tr><th>Lot</th><th>Breed</th><th>Start → Mature</th><th>Buy rate</th><th>Payout ₹/kg</th><th>Lock-in</th><th>Left</th><th></th></tr></thead>
//         <tbody>
//           {lots.map((l) => (
//             <tr key={l.id}>
//               <td><span className="sym">{l.title}</span>{!l.active && <em className="halt"> · closed</em>}</td>
//               <td>{l.breedSymbol}</td>
//               <td>{l.startWeight} → {l.matureWeight} kg</td>
//               <td>{fmt(l.ratePerKg)}/kg</td>
//               <td>
//                 <input type="number" placeholder="market" defaultValue={l.payoutRate ?? ''}
//                   onBlur={(e) => onPayout(l.id, e.target.value)} style={{ width: 90 }} />
//               </td>
//               <td>{l.months} mo</td>
//               <td>{l.remaining}/{l.totalGoats}</td>
//               <td><button className={`btn tiny ${l.active ? 'warn' : ''}`} onClick={() => onToggle(l.id)}>{l.active ? 'Close' : 'Re-open'}</button></td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }

// /* ---------- admin: all investor farms ---------- */
// function InvestorFarms({ investments, onMature }) {
//   if (investments.length === 0) return <p className="muted">No farm investments yet.</p>
//   return (
//     <div className="table-scroll">
//       <table className="table">
//         <thead><tr><th>Investor</th><th>Lot</th><th>Goats</th><th>Cost</th><th>Matures</th><th>Status</th><th>P&L</th><th></th></tr></thead>
//         <tbody>
//           {investments.map((f) => (
//             <tr key={f.id}>
//               <td>{f.userName}</td>
//               <td>{f.title}</td>
//               <td>{f.qty}</td>
//               <td>{fmt(f.cost, 0)}</td>
//               <td className="muted">{new Date(f.maturesAt).toLocaleDateString('en-IN')}</td>
//               <td><span className={`badge ${f.status === 'SOLD' ? 'WARN' : 'BUY'}`}>{f.status}</span></td>
//               <td>{f.pnl == null ? '—' : <span className={f.pnl >= 0 ? 'up' : 'down'}>{fmt(f.pnl, 0)}</span>}</td>
//               <td>{f.status === 'ACTIVE' && <button className="btn tiny" onClick={() => onMature(f.id)}>⏩ Mature</button>}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }

// /* ================= main ================= */
// export default function FarmView() {
//   const role = useMarket((s) => s.role)
//   const breeds = useMarket((s) => s.breeds)
//   const me = useMarket((s) => s.users[s.currentUserId])
//   const lots = useFarm((s) => s.lots)
//   const investments = useFarm((s) => s.investments)
//   const addLot = useFarm((s) => s.addLot)
//   const buyLot = useFarm((s) => s.buyLot)
//   const sellFarm = useFarm((s) => s.sellFarm)
//   const toggleLot = useFarm((s) => s.toggleLot)
//   const setLotPayout = useFarm((s) => s.setLotPayout)
//   const matureFarm = useFarm((s) => s.matureFarm)
//   const resetFarm = useFarm((s) => s.resetFarm)

//   const isAdmin = role === 'admin'

//   /* payout rate = lot's fixed rate, else live breed price */
//   const rateFor = (f) => {
//     const lot = lots.find((l) => l.id === f.lotId)
//     if (lot && lot.payoutRate != null) return lot.payoutRate
//     return breeds.find((b) => b.id === f.breedId)?.price ?? 0
//   }

//   const myFarms = investments
//     .filter((i) => i.userId === me?.id)
//     .map((f) => ({ ...f, rate: rateFor(f), projected: Math.round(f.matureWeight * rateFor(f) * f.qty) }))
//   const active = myFarms.filter((f) => f.status === 'ACTIVE')
//   const sold = myFarms.filter((f) => f.status === 'SOLD')
//   const openLots = lots.filter((l) => l.active)

//   if (isAdmin) {
//     return (
//       <div className="admin-grid">
//         <section className="card">
//           <div className="list-head">
//             <h2>🚜 List a farm lot</h2>
//             <button className="btn tiny danger" onClick={() => { if (window.confirm('Clear all lots & investments?')) resetFarm() }}>Reset farm data</button>
//           </div>
//           <LotForm breeds={breeds} onAdd={addLot} />
//         </section>
//         <section className="card">
//           <div className="list-head"><h2>Lots</h2><span className="muted">{lots.length} listed</span></div>
//           <LotsTable lots={lots} onPayout={setLotPayout} onToggle={toggleLot} />
//         </section>
//         <section className="card">
//           <div className="list-head"><h2>Investor farms</h2><span className="muted">⏩ Mature = demo time-travel</span></div>
//           <InvestorFarms investments={investments} onMature={matureFarm} />
//         </section>
//       </div>
//     )
//   }

//   return (
//     <div>
//       <section className="card">
//         <div className="list-head"><h2>🚜 Farm lots — buy kids, sell adults</h2>
//           <span className="muted">locked till maturity · payout = mature kg × rate</span></div>
//         {openLots.length === 0 && <p className="muted">No lots open right now — check back soon.</p>}
//         <div className="lots-grid">
//           {openLots.map((l) => <LotCard key={l.id} l={l} balance={me?.funds ?? 0} onBuy={buyLot} />)}
//         </div>
//       </section>
//       <section className="card" style={{ marginTop: 14 }}>
//         <div className="list-head"><h2>🐐 My farm</h2>
//           <span className="muted">{active.length} growing · {sold.length} booked</span></div>
//         {myFarms.length === 0 && <p className="muted">No goats yet — invest in a lot above.</p>}
//         <div className="lots-grid">
//           {active.map((f) => <FarmCard key={f.id} f={f} onSell={sellFarm} />)}
//           {sold.map((f) => <FarmCard key={f.id} f={f} onSell={sellFarm} />)}
//         </div>
//       </section>
//     </div>
//   )
// }

import { useState } from 'react'
import { useMarket } from '../store/useMarket'
import { useFarm } from '../store/useFarm'
import { fmt } from '../lib/format'

/* ---------- user: available lot ---------- */
function LotCard({ l, balance, onBuy }) {
  const [qty, setQty] = useState(1)
  const cost = l.buyRate * qty
  const low = cost > balance
  return (
    <div className="card lot-card">
      <div className="list-head">
        <h3>{l.title}</h3>
        <span className="muted">{l.remaining}/{l.totalGoats} goats left</span>
      </div>
      <div className="stats">
        <div className="stat"><span className="k">Goat breed</span><span className="v">{l.goatName}</span></div>
        <div className="stat"><span className="k">Start weight</span><span className="v">{l.startWeight} kg</span></div>
        <div className="stat"><span className="k">Mature weight</span><span className="v">{l.matureWeight} kg</span></div>
        <div className="stat"><span className="k">Buy rate</span><span className="v">{fmt(l.buyRate)} / goat</span></div>
        <div className="stat"><span className="k">Sell rate @ maturity</span><span className="v">{fmt(l.sellRate)}/kg</span></div>
        <div className="stat"><span className="k">Lock-in</span><span className="v">{l.months} months</span></div>
      </div>
      <div className="qty-row">
        <button onClick={() => setQty((v) => Math.max(1, v - 1))}>−</button>
        <input type="number" min="1" max={l.remaining} value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(l.remaining, Math.floor(Number(e.target.value) || 1))))} />
        <button onClick={() => setQty((v) => Math.min(l.remaining, v + 1))}>+</button>
        <span className="muted small">goats · invested {fmt(cost, 0)} {low && <em className="halt">(funds low)</em>}</span>
      </div>
      <button className="btn primary" disabled={l.remaining === 0} onClick={() => onBuy(l.id, qty)}>
        {l.remaining === 0 ? 'Sold out' : `Buy ${qty} goat${qty > 1 ? 's' : ''} — ${fmt(cost, 0)}`}
      </button>
    </div>
  )
}

/* ---------- user: my investment ---------- */
function FarmCard({ f, onSell }) {
  const total = Math.max(f.maturesAt - f.purchasedAt, 1)
  const gone = Date.now() - f.purchasedAt
  const progress = Math.min(100, Math.max(0, Math.round((gone / total) * 100)))
  const currentW = (f.startWeight + (f.matureWeight - f.startWeight) * Math.min(1, gone / total)).toFixed(1)
  const matured = Date.now() >= f.maturesAt
  const daysLeft = Math.max(0, Math.ceil((f.maturesAt - Date.now()) / 86400000))
  const projected = Math.round(f.matureWeight * f.sellRate * f.qty)
  const pnl = projected - f.cost
  return (
    <div className="card lot-card">
      <div className="list-head">
        <h3>{f.title}</h3>
        <span className={`badge ${f.status === 'SOLD' ? 'WARN' : matured ? 'BUY' : 'GROW'}`}>
          {f.status === 'SOLD' ? 'BOOKED' : matured ? 'MATURED' : 'GROWING'}
        </span>
      </div>
      <div className="stats">
        <div className="stat"><span className="k">Invested</span><span className="v">{fmt(f.cost, 0)}</span></div>
        <div className="stat"><span className="k">Goats</span><span className="v">{f.qty}</span></div>
        <div className="stat"><span className="k">Weight now</span><span className="v">{currentW} / {f.matureWeight} kg</span></div>
        <div className="stat"><span className="k">Sell rate</span><span className="v">{fmt(f.sellRate)}/kg</span></div>
        <div className="stat"><span className="k">Value @ maturity</span><span className="v">{fmt(projected, 0)}</span></div>
        <div className="stat"><span className="k">{f.status === 'SOLD' ? 'Booked P&L' : 'Est. P&L'}</span>
          <span className={`v ${f.status === 'SOLD' ? (f.pnl >= 0 ? 'up' : 'down') : pnl >= 0 ? 'up' : 'down'}`}>
            {f.status === 'SOLD' ? fmt(f.pnl, 0) : fmt(pnl, 0)}
          </span>
        </div>
      </div>
      <div className="progress-bar"><div style={{ width: `${progress}%` }} /></div>
      {f.status === 'ACTIVE' && (
        <button className="btn sell" disabled={!matured} onClick={() => onSell(f.id)}>
          {matured
            ? `Sell ${f.qty} goats — ${f.matureWeight}kg × ${fmt(f.sellRate)}/kg = ${fmt(projected, 0)}`
            : `🔒 Locked — matures in ${daysLeft} days`}
        </button>
      )}
    </div>
  )
}

/* ---------- admin: list a lot (standalone form) ---------- */
function LotForm({ onAdd }) {
  const [f, setF] = useState({ goatName: '', title: '', startWeight: 10, matureWeight: 35, buyRate: 4000, sellRate: 1000, months: 8, goats: 100 })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  return (
    <div className="form-grid">
      <label className="field">Goat breed / name<input value={f.goatName} onChange={set('goatName')} placeholder="Sirohi" /></label>
      <label className="field">Lot title (optional)<input value={f.title} onChange={set('title')} placeholder="Auto if empty" /></label>
      <label className="field">Start weight (kg)<input type="number" value={f.startWeight} onChange={set('startWeight')} /></label>
      <label className="field">Mature weight (kg)<input type="number" value={f.matureWeight} onChange={set('matureWeight')} /></label>
      <label className="field">Buy rate (₹ per goat)<input type="number" value={f.buyRate} onChange={set('buyRate')} /></label>
      <label className="field">Sell rate (₹/kg at maturity)<input type="number" value={f.sellRate} onChange={set('sellRate')} /></label>
      <label className="field">Lock-in (months)<input type="number" value={f.months} onChange={set('months')} /></label>
      <label className="field">Goats in lot<input type="number" value={f.goats} onChange={set('goats')} /></label>
      <button className="btn primary" onClick={() => onAdd(f)}>List lot</button>
    </div>
  )
}

/* ---------- admin: lots table ---------- */
function LotsTable({ lots, onSellRate, onToggle }) {
  if (lots.length === 0) return <p className="muted">No lots yet.</p>
  return (
    <div className="table-scroll">
      <table className="table">
        <thead><tr><th>Lot</th><th>Goat</th><th>Start → Mature</th><th>Buy rate (₹/goat)</th><th>Sell rate (₹/kg)</th><th>Lock-in</th><th>Left</th><th></th></tr></thead>
        <tbody>
          {lots.map((l) => (
            <tr key={l.id}>
              <td><span className="sym">{l.title}</span>{!l.active && <em className="halt"> · closed</em>}</td>
              <td>{l.goatName}</td>
              <td>{l.startWeight} → {l.matureWeight} kg</td>
              <td>{fmt(l.buyRate)}</td>
              <td>
                <input type="number" defaultValue={l.sellRate} style={{ width: 90 }}
                  onBlur={(e) => onSellRate(l.id, e.target.value)} />
              </td>
              <td>{l.months} mo</td>
              <td>{l.remaining}/{l.totalGoats}</td>
              <td><button className={`btn tiny ${l.active ? 'warn' : ''}`} onClick={() => onToggle(l.id)}>{l.active ? 'Close' : 'Re-open'}</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ---------- admin: all investor farms ---------- */
function InvestorFarms({ investments, onMature }) {
  if (investments.length === 0) return <p className="muted">No farm investments yet.</p>
  return (
    <div className="table-scroll">
      <table className="table">
        <thead><tr><th>Investor</th><th>Lot</th><th>Goats</th><th>Invested</th><th>Matures</th><th>Status</th><th>P&L</th><th></th></tr></thead>
        <tbody>
          {investments.map((f) => (
            <tr key={f.id}>
              <td>{f.userName}</td>
              <td>{f.title}</td>
              <td>{f.qty}</td>
              <td>{fmt(f.cost, 0)}</td>
              <td className="muted">{new Date(f.maturesAt).toLocaleDateString('en-IN')}</td>
              <td><span className={`badge ${f.status === 'SOLD' ? 'WARN' : 'BUY'}`}>{f.status}</span></td>
              <td>{f.pnl == null ? '—' : <span className={f.pnl >= 0 ? 'up' : 'down'}>{fmt(f.pnl, 0)}</span>}</td>
              <td>{f.status === 'ACTIVE' && <button className="btn tiny" onClick={() => onMature(f.id)}>⏩ Mature</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ================= main ================= */
export default function FarmView() {
  const role = useMarket((s) => s.role)
  const me = useMarket((s) => s.users[s.currentUserId])
  const lots = useFarm((s) => s.lots)
  const investments = useFarm((s) => s.investments)
  const addLot = useFarm((s) => s.addLot)
  const buyLot = useFarm((s) => s.buyLot)
  const sellFarm = useFarm((s) => s.sellFarm)
  const toggleLot = useFarm((s) => s.toggleLot)
  const setLotSellRate = useFarm((s) => s.setLotSellRate)
  const matureFarm = useFarm((s) => s.matureFarm)
  const resetFarm = useFarm((s) => s.resetFarm)

  const isAdmin = role === 'admin'

  const myFarms = investments.filter((i) => i.userId === me?.id)
  const active = myFarms.filter((f) => f.status === 'ACTIVE')
  const sold = myFarms.filter((f) => f.status === 'SOLD')
  const openLots = lots.filter((l) => l.active)
const factoryReset = useFarm((s) => s.factoryReset)
  /* ---------- ADMIN: farm management (separate from market) ---------- */
  if (isAdmin) {
    return (
      <div className="admin-grid">
        <section className="card">
          {/* <div className="list-head">
            <h2>🚜 List a farm lot</h2>
            <button className="btn tiny danger" onClick={() => { if (window.confirm('Clear all lots & investments?')) resetFarm() }}>Reset farm data</button>
          </div> */}
          <div className="list-head">
  <h2>🚜 List a farm lot</h2>
  <div className="btn-row">
   <button className="btn tiny"
  onClick={() => { if (window.confirm('Reset lots — removes ALL listed lots. Investor investments & portfolio data are KEPT (they still mature and pay out). Continue?')) resetFarm() }}>
  Reset lots
</button>
    <button className="btn tiny danger"
      onClick={() => { if (window.confirm('FACTORY RESET — deletes users, wallets, market data, lots & investments. Fresh start. Continue?')) factoryReset() }}>
      Factory reset
    </button>
  </div>
</div>
          <LotForm onAdd={addLot} />
        </section>
        <section className="card">
          <div className="list-head"><h2>Lots</h2><span className="muted">edit sell rate (₹/kg) anytime — applies to active investments</span></div>
          <LotsTable lots={lots} onSellRate={setLotSellRate} onToggle={toggleLot} />
        </section>
        <section className="card">
          <div className="list-head"><h2>Investor farms</h2><span className="muted">⏩ Mature = demo time-travel</span></div>
          <InvestorFarms investments={investments} onMature={matureFarm} />
        </section>
      </div>
    )
  }

  /* ---------- USER: farm only ---------- */
  const investedTotal = active.reduce((a, f) => a + f.cost, 0)
  const bookedProfit = sold.reduce((a, f) => a + (f.pnl || 0), 0)

  return (
    <div>
      <section className="card">
        <div className="list-head"><h2>🚜 Farm lots — buy kids, sell adults</h2>
          <span className="muted">buy at ₹/goat · locked till maturity · sell = mature kg × ₹/kg</span></div>
        {openLots.length === 0 && <p className="muted">No lots open right now — check back soon.</p>}
        <div className="lots-grid">
          {openLots.map((l) => <LotCard key={l.id} l={l} balance={me?.funds ?? 0} onBuy={buyLot} />)}
        </div>
      </section>
      <section className="card" style={{ marginTop: 14 }}>
        <div className="list-head"><h2>🐐 My farm</h2>
          <span className="muted">
            {active.length} growing · {sold.length} booked · invested {fmt(investedTotal, 0)} · booked profit {fmt(bookedProfit, 0)}
          </span></div>
        {myFarms.length === 0 && <p className="muted">No goats yet — invest in a lot above.</p>}
        <div className="lots-grid">
          {active.map((f) => <FarmCard key={f.id} f={f} onSell={sellFarm} />)}
          {sold.map((f) => <FarmCard key={f.id} f={f} onSell={sellFarm} />)}
        </div>
      </section>
    </div>
  )
}