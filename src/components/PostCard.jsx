import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, MessageCircle, Share2, MoreHorizontal, Globe } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(post.likes_count || 0)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(prev => isLiked ? prev - 1 : prev + 1)
  }

  return (
    <div className="glass-card p-6 rounded-[2rem] border-white/5 shadow-3d hover:border-white/10 transition-all duration-500 group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10" />
          <Link to={`/profile/${post.author_id}`}>
            <h4 className="font-bold text-white group-hover:text-indigo-400 transition-colors tracking-wider text-sm">{post.user_name}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{post.handle}</span>
              <span>•</span>
              <Globe size={12} />
            </div>
          </Link>
        </div>
        <button className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-xl">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="pl-1 text-lg text-slate-200 leading-relaxed mb-6 font-light">
        {post.content}
      </div>

      <div className="flex items-center justify-between pt-5 border-t border-white/5">
        <div className="flex items-center gap-6">
          <button 
            onClick={handleLike}
            className={`flex items-center gap-2 group/btn transition-all duration-300 ${isLiked ? 'text-rose-500' : 'text-slate-500 hover:text-rose-500'}`}
          >
            <Heart size={21} fill={isLiked ? "currentColor" : "none"} className={isLiked ? 'animate-heart' : ''} />
            <span className="font-medium text-sm">{likes}</span>
          </button>

          <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 group/btn transition-all">
            <MessageCircle size={21} />
            <span className="font-medium text-sm">24</span>
          </button>

          <button className="flex items-center gap-2 text-slate-500 hover:text-emerald-400 group/btn transition-all">
            <Share2 size={21} />
          </button>
        </div>
      </div>
    </div>
  )
}
