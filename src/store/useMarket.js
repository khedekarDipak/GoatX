// import { create } from 'zustand'
// import { persist } from 'zustand/middleware'
// import { GOATS } from '../data/goats'
// import { fmt } from '../lib/format'

// export const BASE_SUPPLY = 1000
// export const FEE_RATE = 0.0025
// const ADMIN_PIN = '1234'
// const HIST_MAX = 120
// const TICK_MS = 2000

// const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`)
// const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

// const seedHistory = (price) =>
//   Array.from({ length: 40 }, (_, i) => ({
//     t: Date.now() - (40 - i) * TICK_MS,
//     p: +(price * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2),
//   }))

// const seedBreed = (g) => {
//   const supply = clamp(g.supply || BASE_SUPPLY, 100, 100000)
//   const price = +(g.basePrice * (BASE_SUPPLY / supply)).toFixed(2) // start at fair value
//   return { ...g, baseSupply: BASE_SUPPLY, demand: 1, paused: false, supply, price, prevClose: price, history: seedHistory(price) }
// }

// const freshIndex = () => Array.from({ length: 40 }, (_, i) => ({ t: Date.now() - (40 - i) * TICK_MS, p: 1000 }))
// if (role !== 'admin') return null
// export const useMarket = create(
  
//   persist(
//     (set, get) => ({
//       breeds: GOATS.map(seedBreed),
//       holdings: {},   // { breedId: { qty, avg } }
//       orders: [],
//       funds: 1000000,
//       marketOpen: true,
//       index: 1000,
//       indexHistory: freshIndex(),
//       notice: null,
//  role: null,
//       /* ---------- helpers ---------- */
//       say: (type, msg) => set({ notice: { id: uid(), type, msg } }),
//       clearNotice: () => set({ notice: null }),
//       /* ---------- auth ---------- */
//       loginAsUser: () => set({ role: 'user' }),
//       loginAsAdmin: (pin) => {
//         if (String(pin) === ADMIN_PIN) {
//           set({ role: 'admin' })
//           return true
//         }
//         return false
//       },
//       logout: () => set({ role: null }),
//       deposit: (amt) => set((s) => ({ funds: s.funds + Math.max(0, Math.round(amt)) })),

//       /* ---------- price engine (runs every TICK_MS) ---------- */
//       tick: () => {
//         const s = get()
//         if (!s.marketOpen) return
//         const breeds = s.breeds.map((b) => {
//           if (b.paused) return b
//           const fair = b.basePrice * (b.baseSupply / b.supply) * b.demand
//           let p = b.price + (fair - b.price) * 0.12          // pull toward fair value
//           p *= 1 + (Math.random() - 0.5) * 0.008             // market noise
//           p = clamp(p, b.basePrice * 0.05, b.basePrice * 20) // circuit limits
//           return {
//             ...b,
//             price: +p.toFixed(2),
//             history: [...b.history.slice(-(HIST_MAX - 1)), { t: Date.now(), p: +p.toFixed(2) }],
//           }
//         })
//         const index = 1000 * (breeds.reduce((a, b) => a + b.price / b.prevClose, 0) / breeds.length)
//         set({ breeds, index, indexHistory: [...s.indexHistory.slice(-(HIST_MAX - 1)), { t: Date.now(), p: index }] })
//       },

//       /* ---------- trading (users) ---------- */
//       buy: (id, qty) => {
//         const s = get()
//         const b = s.breeds.find((x) => x.id === id)
//         qty = Math.floor(qty)
//         if (!s.marketOpen) return s.say('err', 'Market is closed.')
//         if (!b || qty < 1) return s.say('err', 'Invalid order.')
//         if (b.paused) return s.say('err', `Trading is halted for ${b.symbol}.`)
//         if (qty > b.supply) return s.say('err', `Only ${b.supply} ${b.symbol} available in the market.`)
//         const gross = b.price * qty
//         const fee = gross * FEE_RATE
//         const total = gross + fee
//         if (total > s.funds) return s.say('err', 'Not enough funds in wallet.')
//         const h = s.holdings[id] || { qty: 0, avg: 0 }
//         const holdings = { ...s.holdings, [id]: { qty: h.qty + qty, avg: (h.avg * h.qty + gross) / (h.qty + qty) } }
//         const breeds = s.breeds.map((x) => (x.id === id ? { ...x, supply: Math.max(1, x.supply - qty) } : x))
//         const order = { id: uid(), time: Date.now(), side: 'BUY', breedId: id, symbol: b.symbol, name: b.name, qty, price: b.price, fee, total }
//         set({ funds: s.funds - total, holdings, breeds, orders: [order, ...s.orders].slice(0, 200) })
//         s.say('ok', `Bought ${qty} × ${b.symbol} @ ${fmt(b.price)}`)
//       },

//       sell: (id, qty) => {
//         const s = get()
//         const b = s.breeds.find((x) => x.id === id)
//         const h = s.holdings[id]
//         qty = Math.floor(qty)
//         if (!s.marketOpen) return s.say('err', 'Market is closed.')
//         if (!b || !h || qty < 1) return s.say('err', 'Invalid order.')
//         if (b.paused) return s.say('err', `Trading is halted for ${b.symbol}.`)
//         if (qty > h.qty) return s.say('err', `You own only ${h.qty} ${b.symbol}.`)
//         const gross = b.price * qty
//         const fee = gross * FEE_RATE
//         const holdings = { ...s.holdings }
//         if (h.qty - qty === 0) delete holdings[id]
//         else holdings[id] = { qty: h.qty - qty, avg: h.avg }
//         const breeds = s.breeds.map((x) => (x.id === id ? { ...x, supply: x.supply + qty } : x))
//         const order = { id: uid(), time: Date.now(), side: 'SELL', breedId: id, symbol: b.symbol, name: b.name, qty, price: b.price, fee, total: gross }
//         set({ funds: s.funds + gross - fee, holdings, breeds, orders: [order, ...s.orders].slice(0, 200) })
//         s.say('ok', `Sold ${qty} × ${b.symbol} @ ${fmt(b.price)}`)
//       },

//       /* ---------- admin levers ---------- */
//       setSupply: (id, value) =>
//         set((s) => ({
//           breeds: s.breeds.map((b) => (b.id === id ? { ...b, supply: clamp(Math.round(Number(value) || b.supply), 100, 100000) } : b)),
//         })),

//       nudgeDemand: (id, pct) =>
//         set((s) => ({
//           breeds: s.breeds.map((b) => (b.id === id ? { ...b, demand: clamp(+(b.demand + pct / 100).toFixed(3), 0.2, 3) } : b)),
//         })),

//       togglePause: (id) =>
//         set((s) => ({ breeds: s.breeds.map((b) => (b.id === id ? { ...b, paused: !b.paused } : b)) })),

//       toggleMarket: () =>
//         set((s) => {
//           if (s.marketOpen) return { marketOpen: false }
//           return { marketOpen: true, breeds: s.breeds.map((b) => ({ ...b, prevClose: b.price })) } // new session
//         }),

//       marketEvent: (kind) =>
//         set((s) => ({
//           breeds: s.breeds.map((b) => {
//             if (b.paused) return b
//             if (kind === 'eid') return { ...b, demand: clamp(+(b.demand + 0.15).toFixed(3), 0.2, 3) }
//             if (kind === 'drought') return { ...b, supply: clamp(Math.round(b.supply * 0.75), 100, 100000) }
//             if (kind === 'crash') return { ...b, demand: clamp(+(b.demand - 0.2).toFixed(3), 0.2, 3), supply: clamp(Math.round(b.supply * 1.3), 100, 100000) }
//             return b
//           }),
//         })),

//       addBreed: ({ name, symbol, basePrice, supply }) => {
//         const s = get()
//         const id = (name || '').trim().toLowerCase().replace(/\s+/g, '-')
//         if (!name || !symbol) return s.say('err', 'Name and symbol are required.')
//         if (!basePrice || basePrice <= 0) return s.say('err', 'Base price must be positive.')
//         if (s.breeds.some((b) => b.id === id || b.symbol === symbol.toUpperCase()))
//           return s.say('err', 'That breed is already listed.')
//         const breed = seedBreed({ id, symbol: symbol.toUpperCase(), name: name.trim(), origin: 'New listing', note: 'Listed by admin.', basePrice: Number(basePrice), supply: Number(supply) || BASE_SUPPLY })
//         set({ breeds: [...s.breeds, breed] })
//         s.say('ok', `${breed.symbol} listed on GoatX 🐐`)
//       },

//       resetMarket: () =>
//         set({ breeds: GOATS.map(seedBreed), holdings: {}, orders: [], funds: 1000000, marketOpen: true, index: 1000, indexHistory: freshIndex() }),
//     }),
//     {
//       name: 'goatx-v1',
//       partialize: (s) => ({
//         breeds: s.breeds.map((b) => ({ ...b, history: b.history.slice(-40) })),
//         holdings: s.holdings,
//         orders: s.orders.slice(0, 100),
//         funds: s.funds,
//         marketOpen: s.marketOpen,
//         index: s.index,
//         indexHistory: s.indexHistory.slice(-40),
//          role: s.role,
//       }),
//     }
//   )
// )


import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { GOATS } from '../data/goats'
import { fmt } from '../lib/format'

export const BASE_SUPPLY = 1000
export const FEE_RATE = 0.0025
export const START_FUNDS = 1000000
const ADMIN_PIN = '1234'

const HIST_MAX = 120
const TICK_MS = 2000

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`)
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

const seedHistory = (price) =>
  Array.from({ length: 40 }, (_, i) => ({
    t: Date.now() - (40 - i) * TICK_MS,
    p: +(price * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2),
  }))
const seedBreed = (g) => {
  const supply = clamp(g.supply || BASE_SUPPLY, 100, 100000)
  const price = +(g.basePrice * (BASE_SUPPLY / supply)).toFixed(2)
  return {
    ...g,
    baseSupply: BASE_SUPPLY,
    demand: 1,
    paused: false,
    pinned: false,       // 👈 new
    pinnedPrice: null,   // 👈 new
    supply,
    price,
    prevClose: price,
    history: seedHistory(price),
  }
}
// const seedBreed = (g) => {
//   const supply = clamp(g.supply || BASE_SUPPLY, 100, 100000)
//   const price = +(g.basePrice * (BASE_SUPPLY / supply)).toFixed(2)
//   return {
//     ...g,
//     baseSupply: BASE_SUPPLY,
//     demand: 1,
//     paused: false,
//     supply,
//     price,
//     prevClose: price,
//     history: seedHistory(price),
//   }
// }

const freshIndex = () =>
  Array.from({ length: 40 }, (_, i) => ({ t: Date.now() - (40 - i) * TICK_MS, p: 1000 }))

// 🔐 SHA-256 password hashing (never store plain passwords)
const hash = async (text) => {
  const salted = 'goatx::' + text
  try {
    if (crypto?.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted))
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
    }
  } catch {}
  // fallback for non-secure contexts — demo only
  let h = 5381
  for (const ch of salted) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0
  return 'f' + h.toString(16)
}
// 👤 the logged-in trader's own account (undefined when admin is logged in)
export const useMe = () => useMarket((s) => (s.currentUserId ? s.users[s.currentUserId] : undefined))

export const useMarket = create(
  persist(
    (set, get) => ({
      breeds: GOATS.map(seedBreed),
      users: {},        // { [id]: { id, name, funds, holdings, orders } }
      currentUserId: null,
      role: null,       // null | 'user' | 'admin'
      marketOpen: true,
      index: 1000,
      indexHistory: freshIndex(),
      notice: null,

      say: (type, msg) => set({ notice: { id: uid(), type, msg } }),
      clearNotice: () => set({ notice: null }),

      // /* ---------- auth ---------- */
      // signup: (name) => {
      //   const s = get()
      //   const trimmed = (name || '').trim()
      //   if (trimmed.length < 2) return s.say('err', 'Name must be at least 2 characters.')
      //   if (Object.values(s.users).some((u) => u.name.toLowerCase() === trimmed.toLowerCase()))
      //     return s.say('err', 'That name already exists — use it to login.')
      //   const id = uid()
      //   set({
      //     users: { ...s.users, [id]: { id, name: trimmed, funds: START_FUNDS, holdings: {}, orders: [] } },
      //     currentUserId: id,
      //     role: 'user',
      //   })
      //   s.say('ok', `Account created — ${fmt(START_FUNDS, 0)} demo funds added 🐐`)
      // },

       /* ---------- auth ---------- */
      signup: async ({ name, username, password }) => {
        const s = get()
        const trimmed = (name || '').trim()
        const uname = (username || '').trim().toLowerCase()
        if (trimmed.length < 2) return s.say('err', 'Full name must be at least 2 characters.')
        if (!/^[a-z0-9._]{3,20}$/.test(uname)) return s.say('err', 'Username: 3–20 characters, letters/numbers/._ only.')
        if (!password || password.length < 4) return s.say('err', 'Password must be at least 4 characters.')
        if (Object.values(s.users).some((u) => u.username === uname)) return s.say('err', 'Username already taken — try another.')
        const passHash = await hash(password)
        const id = uid()
        set({
          users: { ...s.users, [id]: { id, name: trimmed, username: uname, passHash, funds: START_FUNDS, holdings: {}, orders: [] } },
          currentUserId: id,
          role: 'user',
        })
               s.say('ok', `Account created for ${uname} — wallet is empty, waiting for admin funds 🐐`)
      },

      loginUser: async ({ username, password }) => {
        const s = get()
        const uname = (username || 'Dipak').trim().toLowerCase()
        const u = Object.values(s.users).find((x) => x.username === uname)
        if (!u) return s.say('err', 'No account with that username.')
        const passHash = await hash(password || '')
        if (passHash !== u.passHash) return s.say('err', 'Wrong password.')
        set({ currentUserId: u.id, role: 'user' })
        s.say('ok', `Welcome back, ${u.name}! 🐐`)
      },
      // loginUser: (name) => {
      //   const s = get()
      //   const u = Object.values(s.users).find((x) => x.name.toLowerCase() === (name || '').trim().toLowerCase())
      //   if (!u) return s.say('err', 'No account with that name.')
      //   set({ currentUserId: u.id, role: 'user' })
      //   s.say('ok', `Welcome back, ${u.name}! 🐐`)
      // },

      loginAsAdmin: (pin) => {
        if (String(pin) === ADMIN_PIN) {
          set({ role: 'admin', currentUserId: null })
          return true
        }
        return false
      },

      logout: () => set({ role: null, currentUserId: null }),

      /* trader tops up own wallet */
      // deposit: (amt) =>
      //   set((s) => {
      //     const u = s.users[s.currentUserId]
      //     if (!u) return {}
      //     return { users: { ...s.users, [u.id]: { ...u, funds: u.funds + Math.max(0, Math.round(amt)) } } }
      //   }),

      /* admin credits any trader */
      adminCredit: (userId, amt) =>
        set((s) => {
          const u = s.users[userId]
          if (!u || !(amt > 0)) return {}
          return { users: { ...s.users, [userId]: { ...u, funds: u.funds + Math.round(amt) } } }
        }),
              /* admin sets a trader's wallet to an exact amount (0 = remove all) */
      adminSetFunds: (userId, amt) =>
        set((s) => {
          const u = s.users[userId]
          const v = Number(amt)
          if (!u || !Number.isFinite(v) || v < 0) return {}
          return { users: { ...s.users, [userId]: { ...u, funds: Math.round(v) } } }
        }),


      /* wallet moves used by the farm system */
      walletPay: (amt) => set((s) => {
        const u = s.users[s.currentUserId]
        if (!u) return {}
        return { users: { ...s.users, [u.id]: { ...u, funds: u.funds - Math.max(0, Math.round(amt)) } } }
      }),

      walletReceive: (amt) => set((s) => {
        const u = s.users[s.currentUserId]
        if (!u) return {}
        return { users: { ...s.users, [u.id]: { ...u, funds: u.funds + Math.max(0, Math.round(amt)) } } }
      }),


      /* ---------- price engine (shared market) ---------- */
            tick: () => {
        const s = get()
        if (!s.marketOpen) return
        const breeds = s.breeds.map((b) => {
          if (b.paused) return b
          // 📌 admin-pinned breeds ignore supply & demand
          const fair = b.pinned && b.pinnedPrice
            ? b.pinnedPrice
            : b.basePrice * (b.baseSupply / b.supply) * b.demand
          let p = b.price + (fair - b.price) * 0.12
          p *= 1 + (Math.random() - 0.5) * 0.008
          const hi = b.pinned && b.pinnedPrice ? b.pinnedPrice * 1.3 : b.basePrice * 20
          const lo = b.pinned && b.pinnedPrice ? b.pinnedPrice * 0.7 : b.basePrice * 0.05
          p = clamp(p, lo, hi)
          return {
            ...b,
            price: +p.toFixed(2),
            history: [...b.history.slice(-(HIST_MAX - 1)), { t: Date.now(), p: +p.toFixed(2) }],
          }
        })
        const index = 1000 * (breeds.reduce((a, b) => a + b.price / b.prevClose, 0) / breeds.length)
        set({ breeds, index, indexHistory: [...s.indexHistory.slice(-(HIST_MAX - 1)), { t: Date.now(), p: index }] })
      },
      // tick: () => {
      //   const s = get()
      //   if (!s.marketOpen) return
      //   const breeds = s.breeds.map((b) => {
      //     if (b.paused) return b
      //     const fair = b.basePrice * (b.baseSupply / b.supply) * b.demand
      //     let p = b.price + (fair - b.price) * 0.12
      //     p *= 1 + (Math.random() - 0.5) * 0.008
      //     p = clamp(p, b.basePrice * 0.05, b.basePrice * 20)
      //     return {
      //       ...b,
      //       price: +p.toFixed(2),
      //       history: [...b.history.slice(-(HIST_MAX - 1)), { t: Date.now(), p: +p.toFixed(2) }],
      //     }
      //   })
      //   const index = 1000 * (breeds.reduce((a, b) => a + b.price / b.prevClose, 0) / breeds.length)
      //   set({ breeds, index, indexHistory: [...s.indexHistory.slice(-(HIST_MAX - 1)), { t: Date.now(), p: index }] })
      // },

      /* ---------- trading (logged-in trader only) ---------- */
      buy: (id, qty) => {
        const s = get()
        const b = s.breeds.find((x) => x.id === id)
        const u = s.users[s.currentUserId]
        qty = Math.floor(qty)
        if (!s.marketOpen) return s.say('err', 'Market is closed.')
        if (s.role !== 'user' || !u) return s.say('err', 'Login as a trader to place orders.')
        if (!b || qty < 1) return s.say('err', 'Invalid order.')
        if (b.paused) return s.say('err', `Trading is halted for ${b.symbol}.`)
        if (qty > b.supply) return s.say('err', `Only ${b.supply} ${b.symbol} available in the market.`)
        const gross = b.price * qty
        const fee = gross * FEE_RATE
        const total = gross + fee
        if (total > u.funds) return s.say('err', 'Not enough funds in wallet.')
        const h = u.holdings[id] || { qty: 0, avg: 0 }
        const holdings = { ...u.holdings, [id]: { qty: h.qty + qty, avg: (h.avg * h.qty + gross) / (h.qty + qty) } }
        const breeds = s.breeds.map((x) => (x.id === id ? { ...x, supply: Math.max(1, x.supply - qty) } : x))
        const order = { id: uid(), time: Date.now(), side: 'BUY', breedId: id, symbol: b.symbol, name: b.name, qty, price: b.price, fee, total }
        const users = { ...s.users, [u.id]: { ...u, funds: u.funds - total, holdings, orders: [order, ...u.orders].slice(0, 200) } }
        set({ users, breeds })
        s.say('ok', `Bought ${qty} × ${b.symbol} @ ${fmt(b.price)}`)
      },

            sell: (id, qty) => {
        const s = get()
        const b = s.breeds.find((x) => x.id === id)
        const u = s.users[s.currentUserId]
        const h = u?.holdings[id]
        qty = Math.floor(qty)
        if (!s.marketOpen) return s.say('err', 'Market is closed.')
        if (s.role !== 'user' || !u) return s.say('err', 'Login as a trader to place orders.')
        if (!b || !h || qty < 1) return s.say('err', 'Invalid order.')
        if (b.paused) return s.say('err', `Trading is halted for ${b.symbol}.`)
        if (qty > h.qty) return s.say('err', `You own only ${h.qty} ${b.symbol}.`)
        const gross = b.price * qty
        const fee = gross * FEE_RATE
        const pnl = (b.price - h.avg) * qty   // 👈 profit booked at sell time
        const holdings = { ...u.holdings }
        if (h.qty - qty === 0) delete holdings[id]
        else holdings[id] = { qty: h.qty - qty, avg: h.avg }
        const breeds = s.breeds.map((x) => (x.id === id ? { ...x, supply: x.supply + qty } : x))
        const order = { id: uid(), time: Date.now(), side: 'SELL', breedId: id, symbol: b.symbol, name: b.name, qty, price: b.price, avg: h.avg, fee, total: gross, pnl }
        const users = { ...s.users, [u.id]: { ...u, funds: u.funds + gross - fee, holdings, orders: [order, ...u.orders].slice(0, 200) } }
        set({ users, breeds })
        s.say('ok', `Sold ${qty} × ${b.symbol} @ ${fmt(b.price)} · P&L ${pnl >= 0 ? '+' : ''}${fmt(pnl, 0)}`)
      },
      // sell: (id, qty) => {
      //   const s = get()
      //   const b = s.breeds.find((x) => x.id === id)
      //   const u = s.users[s.currentUserId]
      //   const h = u?.holdings[id]
      //   qty = Math.floor(qty)
      //   if (!s.marketOpen) return s.say('err', 'Market is closed.')
      //   if (s.role !== 'user' || !u) return s.say('err', 'Login as a trader to place orders.')
      //   if (!b || !h || qty < 1) return s.say('err', 'Invalid order.')
      //   if (b.paused) return s.say('err', `Trading is halted for ${b.symbol}.`)
      //   if (qty > h.qty) return s.say('err', `You own only ${h.qty} ${b.symbol}.`)
      //   const gross = b.price * qty
      //   const fee = gross * FEE_RATE
      //   const holdings = { ...u.holdings }
      //   if (h.qty - qty === 0) delete holdings[id]
      //   else holdings[id] = { qty: h.qty - qty, avg: h.avg }
      //   const breeds = s.breeds.map((x) => (x.id === id ? { ...x, supply: x.supply + qty } : x))
      //   const order = { id: uid(), time: Date.now(), side: 'SELL', breedId: id, symbol: b.symbol, name: b.name, qty, price: b.price, fee, total: gross }
      //   const users = { ...s.users, [u.id]: { ...u, funds: u.funds + gross - fee, holdings, orders: [order, ...u.orders].slice(0, 200) } }
      //   set({ users, breeds })
      //   s.say('ok', `Sold ${qty} × ${b.symbol} @ ${fmt(b.price)}`)
      // },

      /* ---------- admin levers ---------- */
      setSupply: (id, value) =>
        set((s) => ({
          breeds: s.breeds.map((b) => (b.id === id ? { ...b, supply: clamp(Math.round(Number(value) || b.supply), 100, 100000) } : b)),
        })),

      nudgeDemand: (id, pct) =>
        set((s) => ({
          breeds: s.breeds.map((b) => (b.id === id ? { ...b, demand: clamp(+(b.demand + pct / 100).toFixed(3), 0.2, 3) } : b)),
        })),

      togglePause: (id) =>
        set((s) => ({ breeds: s.breeds.map((b) => (b.id === id ? { ...b, paused: !b.paused } : b)) })),
            /* ---------- delist a breed (delete stock) ---------- */
      deleteBreed: (id) => {
        const s = get()
        const b = s.breeds.find((x) => x.id === id)
        if (!b) return s.say('err', 'Breed not found.')
        const price = b.price
        let payout = 0
        const users = {}
        for (const [key, u] of Object.entries(s.users)) {
          const h = u.holdings[id]
          if (!h || h.qty <= 0) {
            users[key] = u
            continue
          }
          const refund = Math.round(h.qty * price)
          payout += refund
          const order = {
            id: uid(), time: Date.now(), side: 'DELIST',
            breedId: id, symbol: b.symbol, name: b.name,
            qty: h.qty, price, avg: h.avg, fee: 0, total: refund,
            pnl: (price - h.avg) * h.qty,
          }
          const holdings = { ...u.holdings }
          delete holdings[id]
          users[key] = { ...u, funds: u.funds + refund, holdings, orders: [order, ...u.orders].slice(0, 200) }
        }
        set({ breeds: s.breeds.filter((x) => x.id !== id), users })
        s.say('ok', `${b.symbol} delisted${payout > 0 ? ` — refunded ${fmt(payout, 0)} to holders` : ''} 🗑️`)
      },




      
      // deleteBreed: (id) => {
      //   const s = get()
      //   const b = s.breeds.find((x) => x.id === id)
      //   if (!b) return s.say('err', 'Breed not found.')
      //   const price = b.price
      //   let payout = 0
      //   const users = {}
      //   for (const [key, u] of Object.entries(s.users)) {
      //     const h = u.holdings[id]
      //     if (!h || h.qty <= 0) {
      //       users[key] = u
      //       continue
      //     }
      //     // settle: refund holders at the last market price
      //     const refund = Math.round(h.qty * price)
      //     payout += refund
      //     const order = {
      //       id: uid(), time: Date.now(), side: 'DELIST',
      //       breedId: id, symbol: b.symbol, name: b.name,
      //       qty: h.qty, price, fee: 0, total: refund,
      //     }
      //     const holdings = { ...u.holdings }
      //     delete holdings[id]
      //     users[key] = { ...u, funds: u.funds + refund, holdings, orders: [order, ...u.orders].slice(0, 200) }
      //   }
      //   set({ breeds: s.breeds.filter((x) => x.id !== id), users })
      //   s.say('ok', `${b.symbol} delisted${payout > 0 ? ` — refunded ${fmt(payout, 0)} to holders` : ''} 🗑️`)
      // },
      /* ---------- admin price override ---------- */








      
      setPrice: (id, value) => {
        const s = get()
        const b = s.breeds.find((x) => x.id === id)
        const v = Number(value)
        if (!b) return s.say('err', 'Breed not found.')
        if (!v || v <= 0) return s.say('err', 'Enter a valid price.')
        const p = clamp(v, 1, b.basePrice * 50)
        const history = [...b.history.slice(-(HIST_MAX - 1)), { t: Date.now(), p }]
        set({
          breeds: s.breeds.map((x) => (x.id === id ? { ...x, price: p, pinned: true, pinnedPrice: p, history } : x)),
        })
        s.say('ok', `${b.symbol} price set to ${fmt(p)} and pinned 📌`)
      },

      releasePrice: (id) => {
        const s = get()
        const b = s.breeds.find((x) => x.id === id)
        if (!b) return s.say('err', 'Breed not found.')
        set({
          breeds: s.breeds.map((x) => (x.id === id ? { ...x, pinned: false, pinnedPrice: null } : x)),
        })
        s.say('ok', `${b.symbol} released — supply & demand control it again`)
      },



      toggleMarket: () =>
        set((s) => {
          if (s.marketOpen) return { marketOpen: false }
          return { marketOpen: true, breeds: s.breeds.map((b) => ({ ...b, prevClose: b.price })) }
        }),

      marketEvent: (kind) =>
        set((s) => ({
          breeds: s.breeds.map((b) => {
            if (b.paused) return b
            if (kind === 'eid') return { ...b, demand: clamp(+(b.demand + 0.15).toFixed(3), 0.2, 3) }
            if (kind === 'drought') return { ...b, supply: clamp(Math.round(b.supply * 0.75), 100, 100000) }
            if (kind === 'crash') return { ...b, demand: clamp(+(b.demand - 0.2).toFixed(3), 0.2, 3), supply: clamp(Math.round(b.supply * 1.3), 100, 100000) }
            return b
          }),
        })),

      addBreed: ({ name, symbol, basePrice, supply }) => {
        const s = get()
        const id = (name || '').trim().toLowerCase().replace(/\s+/g, '-')
        if (!name || !symbol) return s.say('err', 'Name and symbol are required.')
        if (!basePrice || basePrice <= 0) return s.say('err', 'Base price must be positive.')
        if (s.breeds.some((b) => b.id === id || b.symbol === symbol.toUpperCase()))
          return s.say('err', 'That breed is already listed.')
        const breed = seedBreed({ id, symbol: symbol.toUpperCase(), name: name.trim(), origin: 'New listing', note: 'Listed by admin.', basePrice: Number(basePrice), supply: Number(supply) || BASE_SUPPLY })
        set({ breeds: [...s.breeds, breed] })
        s.say('ok', `${breed.symbol} listed on GoatX 🐐`)
      },

      /* resets market + every trader's portfolio, but keeps the accounts */
      resetMarket: () =>
        set((s) => ({
          breeds: GOATS.map(seedBreed),
          marketOpen: true,
          index: 1000,
          indexHistory: freshIndex(),
          // users: Object.fromEntries(
          //   Object.entries(s.users).map(([id, u]) => [id, { ...u, funds: START_FUNDS, holdings: {}, orders: [] }])
          // ),
                    users: { ...s.users, [id]: { id, name: trimmed, username: uname, passHash, funds: 0, holdings: {}, orders: [] } },
        })),
    }),
    {
      name: 'goatx-v2',
      partialize: (s) => ({
        breeds: s.breeds.map((b) => ({ ...b, history: b.history.slice(-40) })),
        users: s.users,
        currentUserId: s.currentUserId,
        role: s.role,
        marketOpen: s.marketOpen,
        index: s.index,
        indexHistory: s.indexHistory.slice(-40),
      }),
    }
  )
)