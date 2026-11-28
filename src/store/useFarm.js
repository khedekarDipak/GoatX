// import { create } from 'zustand'
// import { persist } from 'zustand/middleware'
// import { useMarket } from './useMarket'
// import { fmt } from '../lib/format'

// const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`)
// const say = (type, msg) => useMarket.getState().say(type, msg)

// export const useFarm = create(
//   persist(
//     (set, get) => ({
//       lots: [],
//       investments: [],

//       /* ---------- admin: list a lot ---------- */
//       addLot: ({ breedId, title, startWeight, matureWeight, ratePerKg, payoutRate, months, goats }) => {
//         const m = useMarket.getState()
//         const breed = m.breeds.find((b) => b.id === breedId)
//         if (!breed) return say('err', 'Select a breed for the lot.')
//         if (!title || !title.trim()) return say('err', 'Lot title is required.')
//         const sw = Number(startWeight), mw = Number(matureWeight)
//         if (!(sw > 0) || !(mw > sw)) return say('err', 'Mature weight must be bigger than start weight.')
//         const lockMonths = Math.floor(Number(months))      // 👈 renamed
//         if (!(lockMonths >= 1)) return say('err', 'Lock-in must be at least 1 month.')
//         const goatCount = Math.floor(Number(goats))        // 👈 renamed
//         if (!(goatCount >= 1)) return say('err', 'Lot must contain at least 1 goat.')
//         const lot = {
//           id: uid(), breedId, breedSymbol: breed.symbol, title: title.trim(),
//           startWeight: sw, matureWeight: mw, ratePerKg: Number(ratePerKg) || 0,
//           payoutRate: Number(payoutRate) > 0 ? Number(payoutRate) : null, // null = live market rate
//           months: lockMonths, totalGoats: goatCount, remaining: goatCount,
//           active: true, listedAt: Date.now(),
//         }
//         set((s) => ({ lots: [lot, ...s.lots] }))
//         say('ok', `${lot.title} listed — ${goatCount} goats 🚜`)
//       },

//       toggleLot: (id) => set((s) => ({ lots: s.lots.map((l) => (l.id === id ? { ...l, active: !l.active } : l)) })),

//       setLotPayout: (id, rate) => set((s) => ({
//         lots: s.lots.map((l) => (l.id === id ? { ...l, payoutRate: Number(rate) > 0 ? Number(rate) : null } : l)),
//       })),

//       resetFarm: () => set({ lots: [], investments: [] }),

//       /* ---------- investor: buy kids ---------- */
//       buyLot: (lotId, qty) => {
//         const m = useMarket.getState()
//         const user = m.users[m.currentUserId]
//         const lot = get().lots.find((l) => l.id === lotId)
//         qty = Math.floor(qty)
//         if (m.role !== 'user' || !user) return say('err', 'Login as a trader to invest.')
//         if (!lot || !lot.active) return say('err', 'Lot not available.')
//         if (qty < 1) return say('err', 'Invalid quantity.')
//         if (qty > lot.remaining) return say('err', `Only ${lot.remaining} goats left in this lot.`)
//         const cost = Math.round(qty * lot.startWeight * lot.ratePerKg)
//         if (cost > user.funds) return say('err', 'Not enough funds in wallet.')

//         const d = new Date()
//         d.setMonth(d.getMonth() + lot.months)
//         const farm = {
//           id: uid(), userId: user.id, userName: user.name, lotId: lot.id,
//           title: lot.title, breedId: lot.breedId, breedSymbol: lot.breedSymbol,
//           qty, startWeight: lot.startWeight, matureWeight: lot.matureWeight,
//           ratePerKg: lot.ratePerKg, cost, purchasedAt: Date.now(), maturesAt: d.getTime(),
//           status: 'ACTIVE', soldAt: null, payout: null, pnl: null,
//         }
//         m.walletPay(cost)
//         set((s) => ({
//           investments: [farm, ...s.investments],
//           lots: s.lots.map((l) => {
//             if (l.id !== lotId) return l
//             const rem = l.remaining - qty
//             return { ...l, remaining: rem, active: rem > 0 ? l.active : false }
//           }),
//         }))
//         say('ok', `Bought ${qty} goats from ${lot.title} — matures in ${lot.months} months 🐐`)
//       },

//       /* ---------- investor: sell adults at maturity ---------- */
//       sellFarm: (farmId) => {
//         const m = useMarket.getState()
//         const inv = get().investments.find((i) => i.id === farmId)
//         if (!inv) return say('err', 'Investment not found.')
//         if (m.currentUserId !== inv.userId) return say('err', 'Not your investment.')
//         if (inv.status !== 'ACTIVE') return say('err', 'Already sold.')
//         if (Date.now() < inv.maturesAt) {
//           const days = Math.ceil((inv.maturesAt - Date.now()) / 86400000)
//           return say('err', `🔒 Goats are still growing — matures in ${days} days.`)
//         }
//         const lot = get().lots.find((l) => l.id === inv.lotId)
//         const rate = (lot && lot.payoutRate != null) ? lot.payoutRate
//           : (m.breeds.find((b) => b.id === inv.breedId)?.price ?? 0)
//         if (!(rate > 0)) return say('err', 'Market rate unavailable — ask admin to set a payout rate.')
//         const payout = Math.round(inv.matureWeight * rate * inv.qty)
//         const pnl = payout - inv.cost
//         m.walletReceive(payout)
//         set((s) => ({
//           investments: s.investments.map((i) => (i.id === farmId
//             ? { ...i, status: 'SOLD', soldAt: Date.now(), payout, pnl, soldRate: rate } : i)),
//         }))
//         say('ok', `Sold ${inv.qty} goats — received ${fmt(payout, 0)} (P&L ${pnl >= 0 ? '+' : ''}${fmt(pnl, 0)})`)
//       },

//       /* ---------- admin: demo time-travel ---------- */
//       matureFarm: (farmId) => set((s) => ({
//         investments: s.investments.map((i) => (i.id === farmId ? { ...i, maturesAt: Date.now() - 86400000 } : i)),
//       })),
//     }),
//     { name: 'goatx-farm-v1', partialize: (s) => ({ lots: s.lots, investments: s.investments }) }
//   )
// )



import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useMarket } from './useMarket'
import { fmt } from '../lib/format'

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`)
const say = (type, msg) => useMarket.getState().say(type, msg)

export const useFarm = create(
  persist(
    (set, get) => ({
      lots: [],
      investments: [],

      /* ---------- admin: list a lot (standalone — not linked to market) ---------- */
      addLot: ({ goatName, title, startWeight, matureWeight, buyRate, sellRate, months, goats }) => {
        const name = (goatName || '').trim()
        if (!name) return say('err', 'Goat breed/name is required.')
        if (!title || !title.trim()) title = `${name} kids — ${Number(startWeight)} kg batch`
        const sw = Number(startWeight), mw = Number(matureWeight)
        if (!(sw > 0) || !(mw > sw)) return say('err', 'Mature weight must be bigger than start weight.')
        const br = Number(buyRate)
        if (!(br > 0)) return say('err', 'Buy rate (₹ per goat) must be positive.')
        const sr = Number(sellRate)
        if (!(sr > 0)) return say('err', 'Sell rate (₹/kg) must be positive.')
        const lockMonths = Math.floor(Number(months))
        if (!(lockMonths >= 1)) return say('err', 'Lock-in must be at least 1 month.')
        const goatCount = Math.floor(Number(goats))
        if (!(goatCount >= 1)) return say('err', 'Lot must contain at least 1 goat.')

        const lot = {
          id: uid(), goatName: name, title: title.trim(),
          startWeight: sw, matureWeight: mw,
          buyRate: br, sellRate: sr,
          months: lockMonths, totalGoats: goatCount, remaining: goatCount,
          active: true, listedAt: Date.now(),
        }
        set((s) => ({ lots: [lot, ...s.lots] }))
        say('ok', `${lot.title} listed — ${goatCount} goats 🚜`)
      },

      toggleLot: (id) => set((s) => ({ lots: s.lots.map((l) => (l.id === id ? { ...l, active: !l.active } : l)) })),

      /* admin changes sell rate (₹/kg) — applies LIVE to all ACTIVE investments of the lot */
      setLotSellRate: (id, rate) => set((s) => {
        const r = Number(rate)
        if (!(r > 0)) return {}
        return {
          lots: s.lots.map((l) => (l.id === id ? { ...l, sellRate: r } : l)),
          investments: s.investments.map((i) => (i.lotId === id && i.status === 'ACTIVE' ? { ...i, sellRate: r } : i)),
        }
      }),

      //resetFarm: () => set({ lots: [], investments: [] }),
      resetFarm: () => set({ lots: [] }),

      /* nuclear option — wipes farm + users + wallets + market, then reloads */
      factoryReset: () => {
        localStorage.removeItem('goatx-farm-v2')   // lots + investments
        localStorage.removeItem('goatx-v3')        // users + wallets + market + spot trades
        window.location.reload()
      },
      /* ---------- investor: buy kids (whole goats) ---------- */
      buyLot: (lotId, qty) => {
        const m = useMarket.getState()
        const user = m.users[m.currentUserId]
        const lot = get().lots.find((l) => l.id === lotId)
        qty = Math.floor(qty)
        if (m.role !== 'user' || !user) return say('err', 'Login as a trader to invest.')
        if (!lot || !lot.active) return say('err', 'Lot not available.')
        if (qty < 1) return say('err', 'Invalid quantity.')
        if (qty > lot.remaining) return say('err', `Only ${lot.remaining} goats left in this lot.`)
        const cost = Math.round(qty * lot.buyRate)
        if (cost > user.funds) return say('err', 'Not enough funds in wallet.')

        const d = new Date()
        d.setMonth(d.getMonth() + lot.months)
        const farm = {
          id: uid(), userId: user.id, userName: user.name, lotId: lot.id,
          title: lot.title, goatName: lot.goatName,
          qty, startWeight: lot.startWeight, matureWeight: lot.matureWeight,
          buyRate: lot.buyRate, cost, sellRate: lot.sellRate,
          purchasedAt: Date.now(), maturesAt: d.getTime(),
          status: 'ACTIVE', soldAt: null, payout: null, pnl: null,
        }
        m.walletPay(cost)
        set((s) => ({
          investments: [farm, ...s.investments],
          lots: s.lots.map((l) => {
            if (l.id !== lotId) return l
            const rem = l.remaining - qty
            return { ...l, remaining: rem, active: rem > 0 ? l.active : false }
          }),
        }))
        say('ok', `Bought ${qty} goats @ ${fmt(lot.buyRate)}/goat — matures in ${lot.months} months 🐐`)
      },

      /* ---------- investor: sell at maturity → weight × rate ---------- */
      sellFarm: (farmId) => {
        const m = useMarket.getState()
        const inv = get().investments.find((i) => i.id === farmId)
        if (!inv) return say('err', 'Investment not found.')
        if (m.currentUserId !== inv.userId) return say('err', 'Not your investment.')
        if (inv.status !== 'ACTIVE') return say('err', 'Already sold.')
        if (Date.now() < inv.maturesAt) {
          const days = Math.ceil((inv.maturesAt - Date.now()) / 86400000)
          return say('err', `🔒 Goats are still growing — matures in ${days} days.`)
        }
        const payout = Math.round(inv.matureWeight * inv.sellRate * inv.qty)
        const pnl = payout - inv.cost
        m.walletReceive(payout)
        set((s) => ({
          investments: s.investments.map((i) => (i.id === farmId
            ? { ...i, status: 'SOLD', soldAt: Date.now(), payout, pnl, soldRate: inv.sellRate } : i)),
        }))
        say('ok', `Sold ${inv.qty} goats — ${inv.matureWeight}kg × ₹${inv.sellRate}/kg = ${fmt(payout, 0)} (P&L ${pnl >= 0 ? '+' : ''}${fmt(pnl, 0)})`)
      },

      /* ---------- admin: demo time-travel ---------- */
      matureFarm: (farmId) => set((s) => ({
        investments: s.investments.map((i) => (i.id === farmId ? { ...i, maturesAt: Date.now() - 86400000 } : i)),
      })),
    }),
    { name: 'goatx-farm-v2', partialize: (s) => ({ lots: s.lots, investments: s.investments }) }
  )
)