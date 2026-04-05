import React from 'react'
import { Home, Bell, User, Hash, Bookmark, MoreHorizontal, LayoutGrid } from 'lucide-react'

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Hash },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <div className="flex flex-col gap-2 p-6 glass-card rounded-[2.5rem] border-white/5 h-full">
      <div className="flex items-center gap-3 px-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <LayoutGrid className="text-white" size={26} />
        </div>
        <span className="text-2xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent tracking-tight">Orbit</span>
      </div>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 px-5 py-4 rounded-[1.5rem] transition-all duration-300 group
                ${isActive ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'}
              `}
            >
              <Icon size={24} className={`${isActive ? 'animate-heart' : 'group-hover:scale-110 transition-transform duration-300'}`} />
              <span className="font-semibold text-lg">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <button className="mt-8 btn-primary w-full py-5 text-lg font-bold rounded-[1.5rem] shadow-xl hover:shadow-indigo-500/40 transform active:scale-95 transition-all">
        Create Post
      </button>

      <div className="mt-auto pt-8">
        <div className="flex items-center gap-3 p-4 glass-dark rounded-[1.5rem] border border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white/10" />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm truncate text-white">Guest User</p>
            <p className="text-xs text-slate-500">@guest_orbit</p>
          </div>
          <MoreHorizontal size={18} className="text-slate-500" />
        </div>
      </div>
    </div>
  )
}
