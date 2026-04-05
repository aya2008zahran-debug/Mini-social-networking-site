import React, { useState, useEffect } from 'react'
import { Image, MoreHorizontal, Heart, MessageCircle, Share2, Send } from 'lucide-react'
import { supabase } from '../lib/supabase'
import PostCard from './PostCard'
import { useAuth } from '../context/AuthContext'

export default function Feed() {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [newPost, setNewPost] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPosts()
    const subscription = supabase
      .channel('posts_channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, fetchPosts)
      .subscribe()
    return () => { supabase.removeChannel(subscription) }
  }, [])

  async function fetchPosts() {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setPosts(data)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!newPost.trim() || !user) return
    setLoading(true)
    const { error } = await supabase.from('posts').insert([{ 
      content: newPost, 
      user_name: user?.user_metadata?.full_name || 'Orbit User',
      handle: user?.email?.split('@')[0] || 'orbit',
      author_id: user.id
    }])
    if (!error) setNewPost('')
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-[2rem] border-white/5 shadow-3d">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex-shrink-0" />
          <form onSubmit={handleSubmit} className="flex-1 space-y-4">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What's happening in Orbit?"
              className="w-full bg-transparent border-none focus:ring-0 text-xl placeholder-slate-500 resize-none min-h-[80px]"
            />
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-indigo-400">
                <button type="button" className="p-2 hover:bg-white/5 rounded-xl transition-colors"><Image size={20} /></button>
                <button type="button" className="p-2 hover:bg-white/5 rounded-xl transition-colors"><MoreHorizontal size={20} /></button>
              </div>
              <button 
                type="submit" 
                disabled={!newPost.trim()}
                className="btn-primary rounded-[1rem] px-6 !py-2.5 font-bold disabled:opacity-50 disabled:cursor-not-allowed group flex items-center gap-2"
              >
                Post <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="space-y-6">
        {loading ? (
          <div className="flex justify-center p-10"><div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          posts.map(post => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  )
}
