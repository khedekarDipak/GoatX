// // import { useState } from 'react'
// // import { useMarket } from '../store/useMarket'

// // export default function Login() {
// //   const loginAsUser = useMarket((s) => s.loginAsUser)
// //   const loginAsAdmin = useMarket((s) => s.loginAsAdmin)
// //   const say = useMarket((s) => s.say)
// //   const [mode, setMode] = useState('choose') // 'choose' | 'admin'
// //   const [pin, setPin] = useState('')

// //   const submitAdmin = (e) => {
// //     e.preventDefault()
// //     if (loginAsAdmin(pin)) say('ok', 'Welcome, Admin 👑')
// //     else say('err', 'Wrong admin PIN')
// //     setPin('')
// //   }

// //   return (
// //     <div className="login-wrap">
// //       <div className="card login-card">
// //         <div className="login-logo">🐐</div>
// //         <h1>GoatX</h1>
// //         <p className="muted">Trade goat breeds like stocks</p>

// //         {mode === 'choose' ? (
// //           <div className="login-btns">
// //             <button className="btn primary" onClick={loginAsUser}>Enter as Trader</button>
// //             <button className="btn outline" onClick={() => setMode('admin')}>Admin Login 🔐</button>
// //           </div>
// //         ) : (
// //           <form className="login-form" onSubmit={submitAdmin}>
// //             <input
// //               type="password"
// //               inputMode="numeric"
// //               placeholder="••••"
// //               maxLength={6}
// //               autoFocus
// //               value={pin}
// //               onChange={(e) => setPin(e.target.value)}
// //             />
// //             <div className="login-btns">
// //               <button className="btn primary" type="submit">Login</button>
// //               <button className="btn ghost" type="button" onClick={() => setMode('choose')}>Back</button>
// //             </div>
// //           </form>
// //         )}
// //         <p className="muted small" style={{ marginTop: 14 }}>Demo admin PIN: 1234</p>
// //       </div>
// //     </div>
// //   )
// // }


// import { useState } from 'react'
// import { useMarket, START_FUNDS } from '../store/useMarket'
// import { fmt } from '../lib/format'

// export default function Login() {
//   const users = useMarket((s) => s.users)
//   const loginUser = useMarket((s) => s.loginUser)
//   const signup = useMarket((s) => s.signup)
//   const loginAsAdmin = useMarket((s) => s.loginAsAdmin)
//   const say = useMarket((s) => s.say)
//   const [mode, setMode] = useState('choose') // 'choose' | 'trader' | 'admin'
//   const [name, setName] = useState('')
//   const [pin, setPin] = useState('')

//   const existing = Object.values(users)

//   const continueAsTrader = (e) => {
//     e.preventDefault()
//     const trimmed = name.trim()
//     if (trimmed.length < 2) return say('err', 'Name must be at least 2 characters.')
//     const exists = existing.some((u) => u.name.toLowerCase() === trimmed.toLowerCase())
//     if (exists) loginUser(trimmed)   // existing account → login
//     else signup(trimmed)             // new name → new account
//     setName('')
//   }

//   const submitAdmin = (e) => {
//     e.preventDefault()
//     if (loginAsAdmin(pin)) say('ok', 'Welcome, Admin 👑')
//     else say('err', 'Wrong admin PIN')
//     setPin('')
//   }

//   return (
//     <div className="login-wrap">
//       <div className="card login-card">
//         <div className="login-logo">🐐</div>
//         <h1>GoatX</h1>
//         <p className="muted">Trade goat breeds like stocks</p>

//         {mode === 'choose' && (
//           <div className="login-btns">
//             <button className="btn primary" onClick={() => setMode('trader')}>Trader Login</button>
//             <button className="btn outline" onClick={() => setMode('admin')}>Admin Login 🔐</button>
//           </div>
//         )}

//         {mode === 'trader' && (
//           <form className="login-form" onSubmit={continueAsTrader}>
//             <input placeholder="Enter your name" value={name} autoFocus onChange={(e) => setName(e.target.value)} />
//             <p className="muted small">Existing name = login · New name = new account with {fmt(START_FUNDS, 0)} demo funds</p>
//             <button className="btn primary" type="submit">Continue</button>
//             {existing.length > 0 && (
//               <div className="user-chips">
//                 {existing.map((u) => (
//                   <button key={u.id} type="button" onClick={() => loginUser(u.name)}>{u.name}</button>
//                 ))}
//               </div>
//             )}
//             <button className="btn ghost" type="button" onClick={() => setMode('choose')}>Back</button>
//           </form>
//         )}

//         {mode === 'admin' && (
//           <form className="login-form" onSubmit={submitAdmin}>
//             <input type="password" inputMode="numeric" placeholder="••••" maxLength={6} autoFocus value={pin} onChange={(e) => setPin(e.target.value)} />
//             <button className="btn primary" type="submit">Login</button>
//             <button className="btn ghost" type="button" onClick={() => setMode('choose')}>Back</button>
//           </form>
//         )}

//         {mode !== 'admin' && <p className="muted small" style={{ marginTop: 14 }}>Admin? Demo PIN: 1234</p>}
//       </div>
//     </div>
//   )
// }


import { useState } from 'react'
import { useMarket } from '../store/useMarket'

export default function Login() {
  const loginUser = useMarket((s) => s.loginUser)
  const signup = useMarket((s) => s.signup)
  const loginAsAdmin = useMarket((s) => s.loginAsAdmin)
  const say = useMarket((s) => s.say)
  const [mode, setMode] = useState('choose') // 'choose' | 'login' | 'signup' | 'admin'
  const [form, setForm] = useState({ name: '', username: '', password: '' })
  const [pin, setPin] = useState('')

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const doLogin = (e) => {
    e.preventDefault()
    loginUser({ username: form.username, password: form.password })
  }

  const doSignup = (e) => {
    e.preventDefault()
    signup(form)
  }

  const submitAdmin = (e) => {
    e.preventDefault()
    if (loginAsAdmin(pin)) say('ok', 'Welcome, Admin 👑')
    else say('err', 'Wrong admin PIN')
    setPin('')
  }

  return (
    <div className="login-wrap">
      <div className="card login-card">
        <div className="login-logo">🐐</div>
        <h1>GoatX</h1>
        <p className="muted">Trade goat breeds like stocks</p>

        {mode === 'choose' && (
          <div className="login-btns">
            <button className="btn primary" onClick={() => setMode('login')}>Login</button>
            <button className="btn outline" onClick={() => setMode('signup')}>Create account</button>
            <button className="btn ghost" onClick={() => setMode('admin')}>Admin 🔐</button>
          </div>
        )}

        {mode === 'login' && (
          <form className="login-form" onSubmit={doLogin}>
            <input placeholder="Username" autoFocus value={form.username} onChange={set('username')} />
            <input type="password" placeholder="Password" value={form.password} onChange={set('password')} />
            <button className="btn primary" type="submit">Login</button>
            <button className="btn ghost" type="button" onClick={() => setMode('choose')}>Back</button>
          </form>
        )}

        {mode === 'signup' && (
          <form className="login-form" onSubmit={doSignup}>
            <input placeholder="Full name" autoFocus value={form.name} onChange={set('name')} />
            <input placeholder="Username (3–20, letters/numbers)" value={form.username} onChange={set('username')} />
            <input type="password" placeholder="Password (min 4 characters)" value={form.password} onChange={set('password')} />
           <p className="muted small">Your wallet starts at ₹0 — the admin will credit trading funds.</p>
            <button className="btn primary" type="submit">Create account</button>
            <button className="btn ghost" type="button" onClick={() => setMode('choose')}>Back</button>
          </form>
        )}

        {mode === 'admin' && (
          <form className="login-form" onSubmit={submitAdmin}>
            <input type="password" inputMode="numeric" placeholder="••••" maxLength={6} autoFocus value={pin} onChange={(e) => setPin(e.target.value)} />
            <button className="btn primary" type="submit">Login</button>
            <button className="btn ghost" type="button" onClick={() => setMode('choose')}>Back</button>
          </form>
        )}

        <p className="muted small" style={{ marginTop: 14 }}>🔒 Private by default — every trader sees only their own wallet, holdings & orders.</p>
      </div>
    </div>
  )
}