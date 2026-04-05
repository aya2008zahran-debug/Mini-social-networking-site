import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import Trending from './components/Trending'

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-8">
          
          <aside className="hidden md:block md:col-span-3 sticky top-8 h-fit">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          </aside>

          <main className="col-span-1 md:col-span-12 lg:col-span-6 space-y-6">
            <header className="md:hidden flex items-center justify-between p-4 glass rounded-2xl mb-4">
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Orbit</h1>
            </header>
            <Feed />
          </main>

          <aside className="hidden lg:block lg:col-span-3 sticky top-8 h-fit">
            <Trending />
          </aside>

        </div>
      </div>
    </div>
  )
}

export default App
