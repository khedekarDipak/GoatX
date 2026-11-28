// // import { useMarket } from '../store/useMarket'
// // import { fmt } from '../lib/format'

// // export default function Orders() {
// //   const orders = useMarket((s) => s.orders)
// //   return (
// //     <div className="card">
// //       <div className="list-head"><h2>Order history</h2><span className="muted">{orders.length} orders</span></div>
// //       {orders.length === 0 && <p className="muted">No trades yet.</p>}
// //       <div className="table-scroll">
// //         <table className="table">
// //           <thead><tr><th>Side</th><th>Breed</th><th>Qty</th><th>Price</th><th>Fee</th><th>Total</th><th>Time</th></tr></thead>
// //           <tbody>
// //             {orders.map((o) => (
// //               <tr key={o.id}>
// //                 <td><span className={`badge ${o.side}`}>{o.side}</span></td>
// //                 <td><span className="sym">{o.symbol}</span></td>
// //                 <td>{o.qty}</td>
// //                 <td>{fmt(o.price)}</td>
// //                 <td>{fmt(o.fee)}</td>
// //                 <td>{fmt(o.total)}</td>
// //                 <td className="muted">{new Date(o.time).toLocaleString('en-IN')}</td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   )
// // }



// import { useMarket, useMe } from '../store/useMarket'
// import { fmt } from '../lib/format'

// export default function Orders() {
//   const role = useMarket((s) => s.role)
//   const users = useMarket((s) => s.users)
//   const me = useMe()
//   const isAdmin = role === 'admin'

//   const orders = isAdmin
//     ? Object.values(users).flatMap((u) => u.orders.map((o) => ({ ...o, userName: u.name }))).sort((a, b) => b.time - a.time)
//     : me?.orders || []

//   return (
//     <div className="card">
//       <div className="list-head">
//         <h2>{isAdmin ? 'All traders\u2019 orders' : 'My orders'}</h2>
//         <span className="muted">{orders.length} orders</span>
//       </div>
//       {orders.length === 0 && <p className="muted">No trades yet.</p>}
//       <div className="table-scroll">
//         <table className="table">
//           <thead>
//             <tr>
//               {isAdmin && <th>Trader</th>}
//               <th>Side</th><th>Breed</th><th>Qty</th><th>Price</th><th>Fee</th><th>Total</th><th>Time</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.map((o) => (
//               <tr key={o.id}>
//                 {isAdmin && <td className="muted">{o.userName}</td>}
//                 <td><span className={`badge ${o.side}`}>{o.side}</span></td>
//                 <td><span className="sym">{o.symbol}</span></td>
//                 <td>{o.qty}</td>
//                 <td>{fmt(o.price)}</td>
//                 <td>{fmt(o.fee)}</td>
//                 <td>{fmt(o.total)}</td>
//                 <td className="muted">{new Date(o.time).toLocaleString('en-IN')}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

import { useMarket, useMe } from '../store/useMarket'
import { fmt } from '../lib/format'

export default function Orders() {
  const role = useMarket((s) => s.role)
  const users = useMarket((s) => s.users)
  const me = useMe()
  const isAdmin = role === 'admin'

  const orders = isAdmin
    ? Object.values(users).flatMap((u) => u.orders.map((o) => ({ ...o, userName: u.name }))).sort((a, b) => b.time - a.time)
    : me?.orders || []

  const pnlCell = (o) => {
    if (o.side === 'BUY' || o.pnl == null) return <span className="muted">—</span>
    return <span className={o.pnl >= 0 ? 'up' : 'down'}>{fmt(o.pnl)}</span>
  }

  return (
    <div className="card">
      <div className="list-head">
        <h2>{isAdmin ? 'All traders\u2019 orders' : 'My orders'}</h2>
        <span className="muted">{orders.length} orders</span>
      </div>
      {orders.length === 0 && <p className="muted">No trades yet.</p>}
      <div className="table-scroll">
        <table className="table">
          <thead>
            <tr>
              {isAdmin && <th>Trader</th>}
              <th>Side</th><th>Breed</th><th>Qty</th><th>Price</th><th>P&L</th><th>Total</th><th>Time</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                {isAdmin && <td className="muted">{o.userName}</td>}
                <td><span className={`badge ${o.side}`}>{o.side}</span></td>
                <td><span className="sym">{o.symbol}</span></td>
                <td>{o.qty}</td>
                <td>{fmt(o.price)}</td>
                <td>{pnlCell(o)}</td>
                <td>{fmt(o.total)}</td>
                <td className="muted">{new Date(o.time).toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}