// // import { useMarket } from '../store/useMarket'
// // import { fmt } from '../lib/format'

// // export default function TopBar() {
// //   const funds = useMarket((s) => s.funds)
// //   const open = useMarket((s) => s.marketOpen)
// //   const deposit = useMarket((s) => s.deposit)
// //   return (
// //     <header className="topbar">
// //       <div className="brand">
// //         <span className="logo">🐐</span>
// //         <div>
// //           <h1>GoatX</h1>
// //           <p>Herd Exchange — trade goats like stocks</p>
// //         </div>
// //       </div>
// //       <div className="top-actions">
// //         <span className={`pill ${open ? 'open' : 'closed'}`}>{open ? '● Market Open' : '● Market Closed'}</span>
// //         <span className="funds">{fmt(funds, 0)}</span>
// //         <button className="btn ghost" onClick={() => deposit(100000)}>+ Add ₹1L</button>
// //       </div>
// //     </header>
// //   )
// // }


// // import { useMarket } from '../store/useMarket'
// // import { fmt } from '../lib/format'

// // export default function TopBar() {
// //   const funds = useMarket((s) => s.funds)
// //   const open = useMarket((s) => s.marketOpen)
// //   const deposit = useMarket((s) => s.deposit)
// //   const role = useMarket((s) => s.role)
// //   const logout = useMarket((s) => s.logout)

// //   return (
// //     <header className="topbar">
// //       <div className="brand">
// //         <span className="logo">🐐</span>
// //         <div>
// //           <h1>GoatX</h1>
// //           <p>Herd Exchange — trade goats like stocks</p>
// //         </div>
// //       </div>
// //       <div className="top-actions">
// //         <span className={`pill ${open ? 'open' : 'closed'}`}>{open ? '● Market Open' : '● Market Closed'}</span>
// //         {role === 'admin' ? <span className="pill admin">👑 Admin</span> : <span className="pill trader">🐐 Trader</span>}
// //         <span className="funds">{fmt(funds, 0)}</span>
// //         <button className="btn ghost" onClick={() => deposit(100000)}>+ Add ₹1L</button>
// //         <button className="btn outline" onClick={logout}>Logout</button>
// //       </div>
// //     </header>
// //   )
// // }



// import { useMarket, useMe } from '../store/useMarket'
// import { fmt } from '../lib/format'

// export default function TopBar() {
//   const open = useMarket((s) => s.marketOpen)
//   const role = useMarket((s) => s.role)
//   const deposit = useMarket((s) => s.deposit)
//   const logout = useMarket((s) => s.logout)
//   const me = useMe()

//   return (
//     <header className="topbar">
//       <div className="brand">
//         <span className="logo">🐐</span>
//         <div>
//           <h1>GoatX</h1>
//           <p>Herd Exchange — trade goats like stocks</p>
//         </div>
//       </div>
//       <div className="top-actions">
//         <span className={`pill ${open ? 'open' : 'closed'}`}>{open ? '● Market Open' : '● Market Closed'}</span>
//         {role === 'admin'
//           ? <span className="pill admin">👑 Admin</span>
//           : <span className="pill trader">🐐 {me?.name || 'Trader'}</span>}
//         {me && <span className="funds">{fmt(me.funds, 0)}</span>}
//         {me && <button className="btn ghost" onClick={() => deposit(100000)}>+ Add ₹1L</button>}
//         <button className="btn outline" onClick={logout}>Logout</button>
//       </div>
//     </header>
//   )
// }


import { useMarket, useMe } from '../store/useMarket'
import { fmt } from '../lib/format'

export default function TopBar() {
  const open = useMarket((s) => s.marketOpen)
  const role = useMarket((s) => s.role)
  const logout = useMarket((s) => s.logout)
  const me = useMe()

  return (
    <header className="topbar">
      <div className="brand">
        <span className="logo">🐐</span>
        <div>
          <h1>GoatX</h1>
          <p>Herd Exchange — trade goats like stocks</p>
        </div>
      </div>
      <div className="top-actions">
        <span className={`pill ${open ? 'open' : 'closed'}`}>{open ? '● Market Open' : '● Market Closed'}</span>
        {role === 'admin'
          ? <span className="pill admin">👑 Admin</span>
          : <span className="pill trader">🐐 {me?.name || 'Trader'}</span>}
          {me && (
  <span className="funds" title="Only admin can add funds to your wallet">
    {fmt(me.funds, 0)} {me.funds === 0 && <small className="muted">· ask admin for funds</small>}
  </span>
)}
        {/* {me && (
          <span className="funds" title="Only admin can add funds to your wallet">
            {fmt(me.funds, 0)} <small className="muted">· admin-funded</small>
          </span>
        )} */}
        <button className="btn outline" onClick={logout}>Logout</button>
      </div>
    </header>
  )
}