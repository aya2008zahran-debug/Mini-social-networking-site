import React from 'react'
import { Bookmark, Trash2 } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function BookmarksPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <header className="px-2 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Bookmarks</h2>
            <p className="text-sm text-slate-500">Your saved social gems</p>
          </div>
          <button className="p-3 glass rounded-xl text-slate-500 hover:text-rose-500 transition-all">
            <Trash2 size={20} />
          </button>
        </header>

        <div className="glass-card p-12 rounded-[2.5rem] border-white/5 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400">
            <Bookmark size={48} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Your vault is empty</h3>
            <p className="text-slate-500 max-w-sm mx-auto mt-2 text-sm leading-relaxed">Save interesting posts to read them later. Everything you bookmark will be safely stored here in your private orbit.</p>
          </div>
          <button className="btn-primary rounded-2xl px-10 shadow-xl shadow-indigo-500/20">Explore Trends</button>
        </div>
      </div>
    </PageTransition>
  )
}
