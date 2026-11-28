import { useEffect, useState } from 'react'
import { useMarket } from './store/useMarket'
import TopBar from './components/TopBar'
import IndexStrip from './components/IndexStrip'
import MarketView from './components/MarketView'
import FarmView from './components/FarmView'
import Portfolio from './components/Portfolio'
import Orders from './components/Orders'
import AdminPanel from './components/AdminPanel'
import TradeSheet from './components/TradeSheet'
import Toast from './components/Toast'
import Login from './components/Login'

export default function App() {
  const [tab, setTab] = useState('market')
  const [trade, setTrade] = useState(null) // { id, side }
  const role = useMarket((s) => s.role)

  // 🫀 price engine heartbeat
  useEffect(() => {
    const t = setInterval(() => useMarket.getState().tick(), 2000)
    return () => clearInterval(t)
  }, [])

  // 🚪 not logged in → login screen only
  if (!role) return (<><Login /><Toast /></>)

  // 👑 admin sees everything · 🐐 traders see ONLY the farm model
  const tabs = role === 'admin'
    ? [
        { id: 'market', label: 'Market' },
        { id: 'farm', label: '🚜 Farm' },
        { id: 'orders', label: 'Orders' },
        { id: 'admin', label: '👑 Admin' },
      ]
    : [
        { id: 'farm', label: '🚜 Farm' },
        { id: 'portfolio', label: 'Portfolio' },
      ]

  const defTab = role === 'admin' ? 'market' : 'farm'
  const view = tabs.some((t) => t.id === tab) ? tab : defTab
  const onTrade = (id, side) => setTrade({ id, side })

  return (
    <>
      <TopBar />
      {role === 'admin' && <IndexStrip />}
      <nav className="tabs">
        {tabs.map((t) => (
          <button key={t.id} className={`tab ${view === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>

      {view === 'market' && <MarketView onTrade={onTrade} />}
      {view === 'farm' && <FarmView />}
      {view === 'portfolio' && <Portfolio />}
      {view === 'orders' && <Orders />}
      {view === 'admin' && <AdminPanel />}

      {trade && <TradeSheet breedId={trade.id} side={trade.side} onClose={() => setTrade(null)} />}
      <Toast />
    </>
  )
}