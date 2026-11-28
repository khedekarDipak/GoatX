// import { useEffect, useState } from 'react'
// import { useMarket } from '../store/useMarket'
// import { fmt } from '../lib/format'

// function BreedRow({ b }) {
//   const setSupply = useMarket((s) => s.setSupply)
//   const nudgeDemand = useMarket((s) => s.nudgeDemand)
//   const togglePause = useMarket((s) => s.togglePause)
//   const [draft, setDraft] = useState(b.supply)
//   useEffect(() => setDraft(b.supply), [b.supply])
//   return (
//     <tr>
//       <td><span className="sym">{b.symbol}</span> <span className="muted">{b.name}</span></td>
//       <td>{fmt(b.price)}</td>
//       <td>
//         <div className="supply-cell">
//           <input type="number" value={draft} min="100" onChange={(e) => setDraft(e.target.value)} />
//           <button className="btn tiny" onClick={() => setSupply(b.id, draft)}>Apply</button>
//         </div>
//       </td>
//       <td>
//         <div className="demand-cell">
//           <button className="btn tiny" onClick={() => nudgeDemand(b.id, -5)}>−5%</button>
//           <span>×{b.demand.toFixed(2)}</span>
//           <button className="btn tiny" onClick={() => nudgeDemand(b.id, 5)}>+5%</button>
//         </div>
//       </td>
//       <td><button className={`btn tiny ${b.paused ? 'warn' : ''}`} onClick={() => togglePause(b.id)}>{b.paused ? 'Resume' : 'Halt'}</button></td>
//     </tr>
//   )
// }

// export default function AdminPanel() {
//   const breeds = useMarket((s) => s.breeds)
//   const open = useMarket((s) => s.marketOpen)
//   const toggleMarket = useMarket((s) => s.toggleMarket)
//   const marketEvent = useMarket((s) => s.marketEvent)
//   const addBreed = useMarket((s) => s.addBreed)
//   const resetMarket = useMarket((s) => s.resetMarket)
//   const deposit = useMarket((s) => s.deposit)
//   const [form, setForm] = useState({ name: '', symbol: '', basePrice: '', supply: 1000 })
//   const [dep, setDep] = useState('')
//   const role = useMarket((s) => s.role) 
//   if (role !== 'admin') return null
//   return (
//     <div className="admin-grid">
//       <section className="card">
//         <div className="list-head"><h2>Market controls</h2><span className={`pill ${open ? 'open' : 'closed'}`}>{open ? 'Live' : 'Closed'}</span></div>
//         <div className="btn-row">
//           <button className="btn primary" onClick={toggleMarket}>{open ? 'Close market' : 'Open market'}</button>
//           <button className="btn outline" onClick={() => marketEvent('eid')}>🎉 Eid demand boost</button>
//           <button className="btn outline" onClick={() => marketEvent('drought')}>🌵 Supply shock</button>
//           <button className="btn outline" onClick={() => marketEvent('crash')}>📉 Crash drill</button>
//           <button className="btn danger" onClick={() => { if (window.confirm('Reset all data — breeds, holdings, orders, wallet?')) resetMarket() }}>Reset market</button>
//         </div>
//         <p className="muted small" style={{ marginTop: 10 }}>
//           Fair value = base price × (base supply ÷ current supply) × demand. Prices tick toward fair value every 2s with small noise.
//           User buys shrink supply (price ↑), sells release supply (price ↓).
//         </p>
//       </section>

//       <section className="card">
//         <div className="list-head"><h2>List a new breed</h2></div>
//         <div className="form-grid">
//           <label className="field">Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Saanen" /></label>
//           <label className="field">Symbol<input value={form.symbol} onChange={(e) => setForm({ ...form, symbol: e.target.value.toUpperCase() })} placeholder="SAAN" maxLength={5} /></label>
//           <label className="field">Base price (₹)<input type="number" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: e.target.value })} placeholder="18000" /></label>
//           <label className="field">Initial supply<input type="number" value={form.supply} onChange={(e) => setForm({ ...form, supply: e.target.value })} /></label>
//           <button className="btn primary" onClick={() => { addBreed({ ...form, basePrice: Number(form.basePrice), supply: Number(form.supply) }); setForm({ name: '', symbol: '', basePrice: '', supply: 1000 }) }}>List breed</button>
//         </div>
//       </section>

//       <section className="card">
//         <div className="list-head"><h2>Breed controls</h2><span className="muted">Supply & demand levers</span></div>
//         <div className="table-scroll">
//           <table className="table">
//             <thead><tr><th>Breed</th><th>Price</th><th>Supply</th><th>Demand</th><th>Trading</th></tr></thead>
//             <tbody>{breeds.map((b) => <BreedRow key={b.id} b={b} />)}</tbody>
//           </table>
//         </div>
//       </section>

//       <section className="card">
//         <div className="list-head"><h2>Wallet</h2></div>
//         <div className="form-grid">
//           <label className="field">Amount (₹)<input type="number" value={dep} onChange={(e) => setDep(e.target.value)} placeholder="500000" /></label>
//           <button className="btn primary" onClick={() => { const a = Number(dep); if (a > 0) deposit(a); setDep('') }}>Add funds</button>
//         </div>
//       </section>
//     </div>
//   )
// }






import { useEffect, useState } from 'react'
import { useMarket } from '../store/useMarket'
import { fmt } from '../lib/format'
function BreedRow({ b }) {
  const setSupply = useMarket((s) => s.setSupply)
  const nudgeDemand = useMarket((s) => s.nudgeDemand)
  const togglePause = useMarket((s) => s.togglePause)
  const deleteBreed = useMarket((s) => s.deleteBreed)
  const setPrice = useMarket((s) => s.setPrice)
  const releasePrice = useMarket((s) => s.releasePrice)
  const [draftS, setDraftS] = useState(b.supply)
  const [draftP, setDraftP] = useState('')
  const [form, setForm] = useState({ name: '', symbol: '', basePrice: '', weightKg: 25, supply: 1000 })


// new selectors/state inside AdminPanel:
const adminLots = useMarket((s) => s.adminLots)
const adminFarms = useMarket((s) => s.adminFarms)
const addLot = useMarket((s) => s.addLot)
const setLotPayout = useMarket((s) => s.setLotPayout)
const toggleLot = useMarket((s) => s.toggleLot)
const matureFarm = useMarket((s) => s.matureFarm)
const [lotForm, setLotForm] = useState({ breedId: '', title: '', startWeight: 10, matureWeight: 35, rate: 400, payoutRate: '', months: 8, goats: 100 })

const submitLot = () => {
  const f = lotForm
  if (!f.breedId || !f.title) return
  addLot({ breedId: Number(f.breedId), title: f.title, startWeightKg: Number(f.startWeight),
    matureWeightKg: Number(f.matureWeight), ratePerKg: Number(f.rate),
    payoutRatePerKg: Number(f.payoutRate) > 0 ? Number(f.payoutRate) : null,
    durationMonths: Number(f.months), totalGoats: Number(f.goats) })
}




  useEffect(() => setDraftS(b.supply), [b.supply])
  return (
    <tr>
      <td><span className="sym">{b.symbol}</span> <span className="muted">{b.name}</span></td>
      <td>
        <div className="price-cell">
          <strong>{fmt(b.price)}</strong>
          <input type="number" placeholder="New ₹" value={draftP} onChange={(e) => setDraftP(e.target.value)} />
          <button className="btn tiny" onClick={() => { const v = Number(draftP); if (v > 0) { setPrice(b.id, v); setDraftP('') } }}>Set</button>
          {b.pinned && <button className="btn tiny warn" onClick={() => releasePrice(b.id)}>Release</button>}
          {b.pinned && <span className="pin-tag" title="Price pinned by admin">📌</span>}
        </div>
      </td>
      <td>
        <div className="supply-cell">
          <input type="number" value={draftS} min="100" onChange={(e) => setDraftS(e.target.value)} />
          <button className="btn tiny" onClick={() => setSupply(b.id, draftS)}>Apply</button>
        </div>
      </td>
      <td>
        <div className="demand-cell">
          <button className="btn tiny" onClick={() => nudgeDemand(b.id, -5)}>−5%</button>
          <span>×{b.demand.toFixed(2)}</span>
          <button className="btn tiny" onClick={() => nudgeDemand(b.id, 5)}>+5%</button>
        </div>
      </td>
      <td><button className={`btn tiny ${b.paused ? 'warn' : ''}`} onClick={() => togglePause(b.id)}>{b.paused ? 'Resume' : 'Halt'}</button></td>
      <td>
        <button
          className="btn tiny danger"
          onClick={() => {
            if (window.confirm(`Delist ${b.symbol}? All holders will be refunded at the current price (${fmt(b.price)}/goat).`)) {
              deleteBreed(b.id)
            }
          }}
        >
          Delist
        </button>
      </td>
    </tr>
  )
}
// function BreedRow({ b }) {
//   const setSupply = useMarket((s) => s.setSupply)
//   const nudgeDemand = useMarket((s) => s.nudgeDemand)
//   const togglePause = useMarket((s) => s.togglePause)
//   const deleteBreed = useMarket((s) => s.deleteBreed)
//   const [draft, setDraft] = useState(b.supply)
//   useEffect(() => setDraft(b.supply), [b.supply])
//   return (
//     <tr>
//       <td><span className="sym">{b.symbol}</span> <span className="muted">{b.name}</span></td>
//       <td>{fmt(b.price)}</td>
//       <td>
//         <div className="supply-cell">
//           <input type="number" value={draft} min="100" onChange={(e) => setDraft(e.target.value)} />
//           <button className="btn tiny" onClick={() => setSupply(b.id, draft)}>Apply</button>
//         </div>
//       </td>
//       <td>
//         <div className="demand-cell">
//           <button className="btn tiny" onClick={() => nudgeDemand(b.id, -5)}>−5%</button>
//           <span>×{b.demand.toFixed(2)}</span>
//           <button className="btn tiny" onClick={() => nudgeDemand(b.id, 5)}>+5%</button>
//         </div>
//       </td>
//       <td><button className={`btn tiny ${b.paused ? 'warn' : ''}`} onClick={() => togglePause(b.id)}>{b.paused ? 'Resume' : 'Halt'}</button></td>
//       <td>
//         <button
//           className="btn tiny danger"
//           onClick={() => {
//             if (window.confirm(`Delist ${b.symbol}? All holders will be refunded at the current price (${fmt(b.price)}/goat).`)) {
//               deleteBreed(b.id)
//             }
//           }}
//         >
//           Delist
//         </button>
//       </td>
//     </tr>
//   )
// }

function TraderRow({ u, breeds }) {
  const adminCredit = useMarket((s) => s.adminCredit)
  const adminSetFunds = useMarket((s) => s.adminSetFunds)
  const [amt, setAmt] = useState('')
  const invested = Object.entries(u.holdings).reduce((a, [id, h]) => {
    const b = breeds.find((x) => x.id === id)
    return a + (b ? h.avg * h.qty : 0)
  }, 0)

  const setExact = () => {
    const v = Number(amt)
    if (!Number.isFinite(v) || v < 0) return
    if (window.confirm(`Set ${u.name}'s wallet to exactly ${fmt(v, 0)}?`)) {
      adminSetFunds(u.id, v)
      setAmt('')
    }
  }

  return (
    <tr>
      <td><span className="sym">{u.name}</span> <span className="muted">@{u.username}</span></td>
      <td>{fmt(u.funds, 0)}</td>
      <td>{fmt(invested, 0)}</td>
      <td>{Object.keys(u.holdings).length} breeds · {u.orders.length} trades</td>
      <td>
        <div className="supply-cell">
          <button className="btn tiny" onClick={() => adminCredit(u.id, 100000)}>+₹1L</button>
          <button className="btn tiny" onClick={() => adminCredit(u.id, 500000)}>+₹5L</button>
          <input type="number" placeholder="Set exact ₹" value={amt} onChange={(e) => setAmt(e.target.value)} />
          <button className="btn tiny" onClick={setExact}>Set</button>
          <button
            className="btn tiny danger"
            onClick={() => { if (u.funds > 0 && window.confirm(`Remove ALL funds from ${u.name}'s wallet?`)) adminSetFunds(u.id, 0) }}
          >
            Clear
          </button>
        </div>
      </td>
    </tr>
  )
}


// function TraderRow({ u, breeds }) {
//   const adminCredit = useMarket((s) => s.adminCredit)
//   const [amt, setAmt] = useState('')
//   const invested = Object.entries(u.holdings).reduce((a, [id, h]) => {
//     const b = breeds.find((x) => x.id === id)
//     return a + (b ? h.avg * h.qty : 0)
//   }, 0)
//   return (
//     <tr>
//       <td><span className="sym">{u.name}</span> <span className="muted">@{u.username}</span></td>
//       <td>{fmt(u.funds, 0)}</td>
//       <td>{fmt(invested, 0)}</td>
//       <td>{Object.keys(u.holdings).length} breeds · {u.orders.length} trades</td>
//       <td>
//         <div className="supply-cell">
//           <button className="btn tiny" onClick={() => adminCredit(u.id, 100000)}>+₹1L</button>
//           <button className="btn tiny" onClick={() => adminCredit(u.id, 500000)}>+₹5L</button>
//           <input type="number" placeholder="Custom" value={amt} onChange={(e) => setAmt(e.target.value)} />
//           <button className="btn tiny" onClick={() => { adminCredit(u.id, Number(amt)); setAmt('') }}>Credit</button>
//         </div>
//       </td>
//     </tr>
//   )
// }

export default function AdminPanel() {
  const role = useMarket((s) => s.role)
  const breeds = useMarket((s) => s.breeds)
  const users = useMarket((s) => s.users)
  const open = useMarket((s) => s.marketOpen)
  const toggleMarket = useMarket((s) => s.toggleMarket)
  const marketEvent = useMarket((s) => s.marketEvent)
  const addBreed = useMarket((s) => s.addBreed)
  const resetMarket = useMarket((s) => s.resetMarket)
  const [form, setForm] = useState({ name: '', symbol: '', basePrice: '', supply: 1000 })

  if (role !== 'admin') return null
  const userList = Object.values(users)

  return (
    <div className="admin-grid">
      <section className="card">
        <div className="list-head"><h2>Market controls</h2><span className={`pill ${open ? 'open' : 'closed'}`}>{open ? 'Live' : 'Closed'}</span></div>
        <div className="btn-row">
          <button className="btn primary" onClick={toggleMarket}>{open ? 'Close market' : 'Open market'}</button>
          <button className="btn outline" onClick={() => marketEvent('eid')}>🎉 Eid demand boost</button>
          <button className="btn outline" onClick={() => marketEvent('drought')}>🌵 Supply shock</button>
          <button className="btn outline" onClick={() => marketEvent('crash')}>📉 Crash drill</button>
          <button className="btn danger" onClick={() => { if (window.confirm('Reset market + all trader portfolios? Accounts are kept.')) resetMarket() }}>Reset market</button>
        </div>
        <p className="muted small" style={{ marginTop: 10 }}>
          Fair value = base price × (base supply ÷ current supply) × demand. User buys shrink supply (price ↑), sells release supply (price ↓).
        </p>
      </section>

      <section className="card">
        <div className="list-head"><h2>List a new breed</h2></div>
        <div className="form-grid">
          <label className="field">Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Saanen" /></label>
          <label className="field">Symbol<input value={form.symbol} onChange={(e) => setForm({ ...form, symbol: e.target.value.toUpperCase() })} placeholder="SAAN" maxLength={5} /></label>
          <label className="field">Base price (₹)<input type="number" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: e.target.value })} placeholder="18000" /></label>
          <label className="field">Initial supply<input type="number" value={form.supply} onChange={(e) => setForm({ ...form, supply: e.target.value })} /></label>
          <label className="field">Avg weight (kg)<input type="number" value={form.weightKg} onChange={(e) => setForm({ ...form, weightKg: e.target.value })} /></label>
          <button className="btn primary" onClick={() => { addBreed({ ...form, basePrice: Number(form.basePrice), supply: Number(form.supply) }); setForm({ name: '', symbol: '', basePrice: '', supply: 1000 }) }}>List breed</button>
        </div>
      </section>

      <section className="card">
        <div className="list-head"><h2>Breed controls</h2><span className="muted">Supply & demand levers</span></div>
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th>Breed</th><th>Price</th><th>Supply</th><th>Demand</th><th>Trading</th><th>Delist</th></tr></thead>
            <tbody>{breeds.map((b) => <BreedRow key={b.id} b={b} />)}</tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div className="list-head"><h2>Traders</h2><span className="muted">{userList.length} accounts · new traders start with ₹0</span></div>
        {userList.length === 0 && <p className="muted">No traders yet — accounts appear here as soon as someone logs in with a name.</p>}
        {userList.length > 0 && (
          <div className="table-scroll">
            <table className="table">
              <thead><tr><th>Name</th><th>Wallet</th><th>Invested</th><th>Activity</th><th>Credit funds</th></tr></thead>
              <tbody>{userList.map((u) => <TraderRow key={u.id} u={u} breeds={breeds} />)}</tbody>
            </table>
          </div>
        )}
      </section>




    </div>
  )
}