// // import { useEffect, useState } from 'react'
// // import { useMarket } from './store/useMarket'
// // import TopBar from './components/TopBar'
// // import IndexStrip from './components/IndexStrip'
// // import MarketView from './components/MarketView'
// // import Portfolio from './components/Portfolio'
// // import Orders from './components/Orders'
// // import AdminPanel from './components/AdminPanel'
// // import TradeSheet from './components/TradeSheet'
// // import Toast from './components/Toast'

// // const TABS = [
// //   { id: 'market', label: 'Market' },
// //   { id: 'portfolio', label: 'Portfolio' },
// //   { id: 'orders', label: 'Orders' },
// //   { id: 'admin', label: 'Admin' },
// // ]

// // export default function App() {
// //   const [tab, setTab] = useState('market')
// //   const [trade, setTrade] = useState(null) // { id, side }

// //   // 🫀 the heartbeat — price engine
// //   useEffect(() => {
// //     const t = setInterval(() => useMarket.getState().tick(), 2000)
// //     return () => clearInterval(t)
// //   }, [])

// //   const onTrade = (id, side) => setTrade({ id, side })

// //   return (
// //     <>
// //       <TopBar />
// //       <IndexStrip />
// //       <nav className="tabs">
// //         {TABS.map((t) => (
// //           <button key={t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>{t.label}</button>
// //         ))}
// //       </nav>
// //       {tab === 'market' && <MarketView onTrade={onTrade} />}
// //       {tab === 'portfolio' && <Portfolio onTrade={onTrade} />}
// //       {tab === 'orders' && <Orders />}
// //       {tab === 'admin' && <AdminPanel />}
// //       {trade && <TradeSheet breedId={trade.id} side={trade.side} onClose={() => setTrade(null)} />}
// //       <Toast />
// //     </>
// //   )
// // }


// import { useEffect, useState } from 'react'
// import { useMarket } from './store/useMarket'
// import TopBar from './components/TopBar'
// import IndexStrip from './components/IndexStrip'
// import MarketView from './components/MarketView'
// import Portfolio from './components/Portfolio'
// import Orders from './components/Orders'
// import AdminPanel from './components/AdminPanel'
// import TradeSheet from './components/TradeSheet'
// import Toast from './components/Toast'
// import Login from './components/Login'

// export default function App() {
//   const [tab, setTab] = useState('market')
//   const [trade, setTrade] = useState(null) // { id, side }
//   const role = useMarket((s) => s.role)

//   // 🫀 the heartbeat — price engine
//   useEffect(() => {
//     const t = setInterval(() => useMarket.getState().tick(), 2000)
//     return () => clearInterval(t)
//   }, [])

//   // 🚪 not logged in → show only the login screen
//   if (!role) return (<><Login /><Toast /></>)

//   // 👑 admin tab only exists for admins
//   const tabs = [
//     { id: 'market', label: 'Market' },
//     { id: 'portfolio', label: 'Portfolio' },
//     { id: 'orders', label: 'Orders' },
//     ...(role === 'admin' ? [{ id: 'admin', label: '👑 Admin' }] : []),
//   ]
//   const view = tab === 'admin' && role !== 'admin' ? 'market' : tab
//   const onTrade = (id, side) => setTrade({ id, side })
 
//   return (
//     <>
//       <TopBar />
//       <IndexStrip />
//       <nav className="tabs">
//         {tabs.map((t) => (
//           <button key={t.id} className={`tab ${view === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
//             {t.label}
//           </button>
//         ))}
//       </nav>
//       {view === 'market' && <MarketView onTrade={onTrade} />}
//       {view === 'portfolio' && <Portfolio onTrade={onTrade} />}
//       {view === 'orders' && <Orders />}
//       {view === 'admin' && <AdminPanel />}
//       {trade && <TradeSheet breedId={trade.id} side={trade.side} onClose={() => setTrade(null)} />}
//       <Toast />
//     </>
//   )
// }



import { useEffect, useState } from 'react'
import { useMarket } from './store/useMarket'
import TopBar from './components/TopBar'
import IndexStrip from './components/IndexStrip'
import MarketView from './components/MarketView'
import Portfolio from './components/Portfolioold'
import Orders from './components/Orders'
import AdminPanel from './components/AdminPanel'
import TradeSheet from './components/TradeSheet'
import Toast from './components/Toast'
import Login from './components/Login'

export default function App() {
   const [tab, setTab] = useState('market')
  const [trade, setTrade] = useState(null) // { id, side }
   const role = useMarket((s) => s.role)
  const tabs = [
    { id: 'market', label: 'Market' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'orders', label: 'Orders' },
    ...(role === 'admin' ? [{ id: 'admin', label: '👑 Admin' }] : []),
  ]




  useEffect(() => {
    const t = setInterval(() => useMarket.getState().tick(), 2000)
    return () => clearInterval(t)
  }, [])

          


  if (!role) return (<><Login /><Toast /></>)


  const view = tab === 'admin' && role !== 'admin' ? 'market' : tab
  const onTrade = (id, side) => setTrade({ id, side })

  return (
    <>
      <TopBar />
      <IndexStrip />
      <nav className="tabs">
        {tabs.map((t) => (
          <button key={t.id} className={`tab ${view === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
      {view === 'market' && <MarketView onTrade={onTrade} />}
      {view === 'portfolio' && <Portfolio onTrade={onTrade} />}
      {view === 'orders' && <Orders />}
      {view === 'admin' && <AdminPanel />}
      {/* ⬇️ this line is what opens the sheet — breedId must be trade.id */}
      {trade && <TradeSheet breedId={trade.id} side={trade.side} onClose={() => setTrade(null)} />}
      <Toast />
    </>
  )
}