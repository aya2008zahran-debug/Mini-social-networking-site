import React from 'react'
import { Search, TrendingUp, Sparkles } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const ExplorePage = () => {
  const topics = ['Technology', 'Design', 'Space', 'Metaverse', 'AI Tools', 'Architecture']

  return (
    <PageTransition>
      <div className="space-y-6">
        <header className="px-2">
          <h2 className="text-2xl font-bold text-white mb-4">Explore</h2>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search Orbit..." 
              className="input-glass pl-12 h-14 bg-white/5 border-white/5 group-focus-within:border-indigo-500/30"
            />
          </div>
        </header>

        <section className="glass-card p-6 rounded-[2rem] border-white/5 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 blur-2xl">
            <Sparkles size={120} className="text-indigo-500" />
          </div>
          <h3 className="flex items-center gap-2 font-bold text-xl mb-6 text-white">
            <TrendingUp className="text-indigo-500" size={20} />
            Top Trend
          </h3>
          <div className="space-y-2 relative z-10">
            <p className="text-sm font-bold text-indigo-400">Featured Topic</p>
            <h1 className="text-3xl font-black text-white leading-tight uppercase tracking-tight">The Future of Neural Interfaces</h1>
            <p className="text-slate-400 text-sm">84.2K people are talking about this right now.</p>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4">
          {topics.map(topic => (
            <div key={topic} className="glass-card p-6 rounded-3xl border-white/5 hover:border-indigo-500/20 hover:bg-white/5 transition-all cursor-pointer group">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Topic</span>
              <h4 className="font-bold text-white group-hover:text-indigo-400 transition-colors">#{topic}</h4>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}

export default ExplorePage
