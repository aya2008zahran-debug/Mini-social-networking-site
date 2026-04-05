import React from 'react'
import Feed from '../components/Feed'
import PageTransition from '../components/PageTransition'

const HomePage = () => {
  return (
    <PageTransition>
      <header className="mb-6 flex justify-between items-center px-2">
        <div>
          <h2 className="text-2xl font-bold text-white">Home</h2>
          <p className="text-sm text-slate-500">Your social orbit today</p>
        </div>
        <div className="w-10 h-10 rounded-full glass border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-all">
          <span className="text-indigo-400 font-bold">✨</span>
        </div>
      </header>
      <Feed />
    </PageTransition>
  )
}

export default HomePage
