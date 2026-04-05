import React from 'react'
import { Bell, Heart, UserPlus, MessageSquare } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function NotificationsPage() {
  const alerts = [
    { type: 'like', user: 'Sarah Chen', action: 'liked your post', time: '2m' },
    { type: 'follow', user: 'David Miller', action: 'started following you', time: '1h' },
    { type: 'comment', user: 'Orbit Designer', action: 'replied to your comment', time: '3h' },
  ]

  const getIcon = (type) => {
    if (type === 'like') return <Heart className="text-rose-500" size={18} fill="currentColor" />
    if (type === 'follow') return <UserPlus className="text-indigo-400" size={18} />
    if (type === 'comment') return <MessageSquare className="text-emerald-400" size={18} />
    return <Bell className="text-slate-500" size={18} />
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <header className="px-2">
          <h2 className="text-2xl font-bold text-white">Notifications</h2>
          <p className="text-sm text-slate-500">Recent activity in your orbit</p>
        </header>

        <div className="glass-card rounded-[2rem] border-white/5 overflow-hidden">
          {alerts.map((alert, i) => (
            <div key={i} className={`flex items-center gap-4 p-6 hover:bg-white/5 transition-all cursor-pointer ${i !== alerts.length - 1 ? 'border-b border-white/5' : ''}`}>
              <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center shrink-0">
                {getIcon(alert.type)}
              </div>
              <div className="flex-1">
                <p className="text-sm text-white"><span className="font-bold">{alert.user}</span> {alert.action}</p>
                <p className="text-xs text-slate-500 mt-1">{alert.time} ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
