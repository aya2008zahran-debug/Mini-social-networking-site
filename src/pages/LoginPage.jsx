import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const { error } = await signIn({ email, password })
    if (error) alert(error.message)
    else navigate('/')
    setLoading(false)
  }

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="glass-card w-full max-w-md p-10 rounded-[2.5rem] border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full" />
          
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-white tracking-tight mb-2 uppercase">Login</h1>
            <p className="text-slate-500">Access your Orbit dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-400 ml-4">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-glass pl-12 h-14" 
                  placeholder="name@email.com" 
                  required 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-400 ml-4">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-glass pl-12 h-14" 
                  placeholder="••••••••" 
                  required 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full h-14 text-lg font-bold rounded-2xl flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Sign In <ArrowRight size={20} /></>}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500">
            Need an account? <Link to="/signup" className="text-indigo-400 font-bold hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </PageTransition>
  )
}
