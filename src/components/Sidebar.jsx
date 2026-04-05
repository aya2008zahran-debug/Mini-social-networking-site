import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Home, Bell, User, Hash, Bookmark, LogOut, LayoutGrid } from 'lucide-react'

export default function Sidebar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'explore', label: 'Explore', icon: Hash, path: '/explore' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/notifications' },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark, path: '/bookmarks' },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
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
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-4 px-5 py-4 rounded-[1.5rem] transition-all duration-300 group
                ${isActive ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'}
              `}
            >
              {({ isActive }) => (
                <>
                  <Icon size={24} className={`${isActive ? 'animate-heart text-indigo-400' : 'group-hover:scale-110 transition-transform duration-300'}`} />
                  <span className="font-semibold text-lg">{item.label}</span>
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      <div className="mt-auto pt-8 space-y-4">
        {/* User Card */}
        <div className="flex items-center gap-3 p-4 glass-dark rounded-[1.5rem] border border-white/5 group">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white/10" />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm truncate text-white">{user?.user_metadata?.full_name || 'User'}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full py-4 rounded-[1.5rem] text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 transition-all text-sm font-bold"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  )
}
