

// import { useState } from 'react'
// import { useMarket, useMe, FEE_RATE } from '../store/useMarket'
// import { fmt } from '../lib/format'
//            // GoatDetail


// export default function TradeSheet({ breedId, side, onClose }) {
//   const b = useMarket((s) => s.breeds.find((x) => x.id === breedId))
//   const me = useMe()
//   const open = useMarket((s) => s.marketOpen)
//   const buy = useMarket((s) => s.buy)
//   const sell = useMarket((s) => s.sell)
//   const [qty, setQty] = useState(1)

//    if (!b)
//     return (
//       <div className="sheet-backdrop" onClick={onClose}>
//         <div className="sheet" onClick={(e) => e.stopPropagation()}>
//           <div className="sheet-head"><h3>⚠️ Problem</h3><button className="close" onClick={onClose}>✕</button></div>
//           <p className="muted">Breed not found. Check that App.jsx renders the sheet with <code>breedId={'{trade.id}'}</code> and that GoatDetail calls <code>onTrade(b.id, 'BUY')</code>.</p>
//         </div>
//       </div>
//     )
//   const h = me?.holdings?.[breedId]
//   const owned = h?.qty || 0
//   const funds = me?.funds || 0
//   const gross = b.price * qty
//   const fee = gross * FEE_RATE
//   const total = side === 'BUY' ? gross + fee : gross - fee

//   const problem =
//     !me ? 'Only traders can place orders.' :
//     !open ? 'Market is closed.' :
//     b.paused ? `${b.symbol} trading is halted.` :
//     side === 'BUY'
//       ? qty > b.supply ? `Only ${b.supply} available.` : total > funds ? 'Not enough funds.' : null
//       : qty > owned ? `You own only ${owned}.` : null

//   const confirm = () => {
//     if (problem) return
//     side === 'BUY' ? buy(breedId, qty) : sell(breedId, qty)
//     onClose()
//   }

//   return (
//     <div className="sheet-backdrop" onClick={onClose}>
//       <div className="sheet" onClick={(e) => e.stopPropagation()}>
//         <div className="sheet-head">
//           <h3>{side === 'BUY' ? 'Buy' : 'Sell'} {b.symbol}</h3>
//           <button className="close" onClick={onClose}>✕</button>
//         </div>
//         <div className="sumrow"><span>{b.name}</span><strong>{fmt(b.price)} / goat</strong></div>
//         <div className="qty-row">
//           <button onClick={() => setQty((v) => Math.max(1, v - 1))}>−</button>
//           <input type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, Math.floor(Number(e.target.value) || 1)))} />
//           <button onClick={() => setQty((v) => v + 1)}>+</button>
//           <span className="muted small">goats</span>
//         </div>
//         <div className="chips">
//           {[1, 5, 10, 25, 50].map((n) => <button key={n} onClick={() => setQty(n)}>{n}</button>)}
//         </div>
//         <div className="sumrows">
//           <div className="sumrow"><span>Order value</span><span>{fmt(gross)}</span></div>
//           <div className="sumrow"><span>Brokerage ({(FEE_RATE * 100).toFixed(2)}%)</span><span>{fmt(fee)}</span></div>
//           <div className="sumrow total"><span>{side === 'BUY' ? 'You pay' : 'You receive'}</span><span>{fmt(total)}</span></div>
//           <div className="sumrow"><span>{side === 'BUY' ? 'Wallet balance' : 'Your holding'}</span><span>{side === 'BUY' ? fmt(funds) : `${owned} goats`}</span></div>
//         </div>
//         {problem && <p className="sheet-warn">⚠️ {problem}</p>}
//         <button className={`btn ${side === 'BUY' ? 'primary' : 'sell'} confirm`} disabled={!!problem} onClick={confirm}>
//           {side === 'BUY' ? 'Place buy order' : 'Place sell order'}
//         </button>
//       </div>
//     </div>
//   )
// }


import { useState } from 'react'
import { useMarket, useMe, FEE_RATE } from '../store/useMarket'
import { fmt } from '../lib/format'

export default function TradeSheet({ breedId, side, onClose }) {
  const b = useMarket((s) => s.breeds.find((x) => x.id === breedId))
  const me = useMe()
  const open = useMarket((s) => s.marketOpen)
  const buy = useMarket((s) => s.buy)
  const sell = useMarket((s) => s.sell)
  const [kg, setKg] = useState(1)

  if (!b) return null
  const weight = Number(b.weightKg) || 25
  const h = me?.holdings?.[breedId]
  const owned = h?.qty || 0
  const ownedGoats = owned ? (owned / weight).toFixed(1) : '0'
  const funds = me?.funds || 0
  const gross = b.price * kg
  const fee = gross * FEE_RATE
  const total = side === 'BUY' ? gross + fee : gross - fee
  const goats = (kg / weight).toFixed(1)

  const problem =
    !me ? 'Only traders can place orders.' :
    !open ? 'Market is closed.' :
    b.paused ? `${b.symbol} trading is halted.` :
    side === 'BUY'
      ? kg > b.supply ? `Only ${b.supply} kg available.` : total > funds ? 'Not enough funds.' : null
      : kg > owned ? `You own only ${owned} kg.` : null

  const confirm = () => {
    if (problem) return
    side === 'BUY' ? buy(breedId, kg) : sell(breedId, kg)
    onClose()
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <h3>{side === 'BUY' ? 'Buy' : 'Sell'} {b.symbol}</h3>
          <button className="close" onClick={onClose}>✕</button>
        </div>
        <div className="sumrow"><span>{b.name} · {weight} kg/goat</span><strong>{fmt(b.price)} / kg</strong></div>

        <div className="qty-row">
          <button onClick={() => setKg((v) => Math.max(1, v - weight))}>−</button>
          <input type="number" min="1" value={kg} onChange={(e) => setKg(Math.max(1, Math.floor(Number(e.target.value) || 1)))} />
          <button onClick={() => setKg((v) => v + weight)}>+</button>
          <span className="muted small">kg · ≈ {goats} goats</span>
        </div>
        <div className="chips">
          {[1, 2, 5, 10, 25].map((n) => (
            <button key={n} onClick={() => setKg(n * weight)}>{n} goat{n > 1 ? 's' : ''}</button>
          ))}
        </div>

        <div className="sumrows">
          <div className="sumrow"><span>{kg} kg ≈ {goats} goats</span><span>{fmt(b.price)} / kg</span></div>
          <div className="sumrow"><span>Order value</span><span>{fmt(gross)}</span></div>
          <div className="sumrow"><span>Brokerage ({(FEE_RATE * 100).toFixed(2)}%)</span><span>{fmt(fee)}</span></div>
          <div className="sumrow total"><span>{side === 'BUY' ? 'You pay' : 'You receive'}</span><span>{fmt(total)}</span></div>
          <div className="sumrow"><span>{side === 'BUY' ? 'Wallet balance' : 'Your holding'}</span>
            <span>{side === 'BUY' ? fmt(funds) : `${owned} kg ≈ ${ownedGoats} goats`}</span></div>
        </div>
        {problem && <p className="sheet-warn">⚠️ {problem}</p>}
        <button className={`btn ${side === 'BUY' ? 'primary' : 'sell'} confirm`} disabled={!!problem} onClick={confirm}>
          {side === 'BUY' ? 'Place buy order' : 'Place sell order'}
        </button>
      </div>
    </div>
  )
}