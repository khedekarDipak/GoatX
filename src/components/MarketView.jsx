// import { useState } from 'react'
// import MarketList from './MarketList'
// import GoatDetail from './GoatDetail'

// export default function MarketView({ onTrade }) {
//   const [selected, setSelected] = useState(null)
//   return (
//     <div className={`market ${selected ? 'has-detail' : ''}`}>
//       <section className="list-pane"><MarketList selected={selected} onSelect={setSelected} /></section>
//       <section className="detail-pane">
//         {selected && <GoatDetail breedId={selected} onTrade={onTrade} onBack={() => setSelected(null)} />}
//       </section>
//     </div>
//   )
// }


import { useState } from 'react'
import MarketList from './MarketList'
import GoatDetail from './GoatDetail'

export default function MarketView({ onTrade }) {
  const [selected, setSelected] = useState(null)
  return (
    <div className={`market ${selected ? 'has-detail' : ''}`}>
      <section className="list-pane">
        <MarketList selected={selected} onSelect={setSelected} />
      </section>
      <section className="detail-pane">
        {selected && <GoatDetail breedId={selected} onTrade={onTrade} onBack={() => setSelected(null)} />}
      </section>
    </div>
  )
}