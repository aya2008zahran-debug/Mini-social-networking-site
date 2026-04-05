import React from 'react'
import { TrendingUp, Users, ChevronRight } from 'lucide-react'

export default function Trending() {
  const trends = [
    { tag: 'Glassmorphism', posts: '12.5K' },
    { tag: 'OrbitUI', posts: '8.2K' },
    { tag: 'SpaceTech', posts: '5.1K' },
  ]

  const suggestions = [
    { name: 'Sarah Chen', handle: '@sarah' },
    { name: 'Orbit Designer', handle: '@orbit_ui' },
  ]

  return (
    <div className="space-y-6 h-full">
      <div className="glass-card p-6 rounded-[2.5rem] border-white/5">
        <h3 className="flex items-center gap-2 text-xl font-bold mb-6 text-white px-2">
          <TrendingUp className="text-indigo-500" size={24} />
          Trending Now
        </h3>
        <div className="space-y-4">
          {trends.map((trend) => (
            <div key={trend.tag} className="p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group">
              <p className="text-xs text-indigo-400 font-bold mb-1">Trending</p>
              <h4 className="font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">#{trend.tag}</h4>
              <p className="text-xs text-slate-500">{trend.posts} Posts</p>
            </div>
          ))}
        </div>
        <button className="w-full text-indigo-400 font-semibold text-sm mt-4 hover:underline flex items-center justify-center gap-1 group">
          Show More <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="glass-card p-6 rounded-[2.5rem] border-white/5">
        <h3 className="flex items-center gap-2 text-xl font-bold mb-6 text-white px-2">
          <Users className="text-indigo-500" size={24} />
          Suggestions
        </h3>
        <div className="space-y-4">
          {suggestions.map((user) => (
            <div key={user.handle} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10" />
                <div>
                  <h4 className="font-bold text-sm text-white">{user.name}</h4>
                  <p className="text-xs text-slate-500">{user.handle}</p>
                </div>
              </div>
              <button className="px-5 py-2 bg-white text-black font-bold text-xs rounded-full hover:bg-slate-200 transition-colors">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
