import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { Settings, Calendar, Link as LinkIcon, MapPin, Loader2, Eye } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PostCard from '../components/PostCard'

export default function ProfilePage() {
  const { id } = useParams()
  const { user: currentUser } = useAuth()
  const [profile, setProfile] = useState(null)
  const [posts, setPosts] = useState([])
  const [stats, setStats] = useState({ posts: 0, likes: 0 })
  const [loading, setLoading] = useState(true)

  const profileId = id || currentUser?.id

  useEffect(() => {
    if (!profileId) return

    async function fetchProfileData() {
      setLoading(true)
      
      // 1. زيادة عدد المشاهدات (إذا كان الزائر ليس صاحب الحساب)
      if (id && id !== currentUser?.id) {
        await supabase.rpc('increment_profile_views', { profile_id: profileId })
      }

      // 2. جلب مخلص الملف الشخصي
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profileId)
        .single()
      
      setProfile(profileData)

      // 3. جلب المنشورات والإحصائيات
      const { data: postsData } = await supabase
        .from('posts')
        .select('*')
        .eq('author_id', profileId)
        .order('created_at', { ascending: false })

      setPosts(postsData || [])
      
      // حساب الإحصائيات برمجياً
      const totalLikes = postsData?.reduce((acc, post) => acc + (post.likes_count || 0), 0) || 0
      setStats({
        posts: postsData?.length || 0,
        likes: totalLikes
      })

      setLoading(false)
    }

    fetchProfileData()
  }, [profileId, id, currentUser?.id])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="animate-spin text-indigo-500" size={40} />
    </div>
  )

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="glass-card rounded-[2.5rem] border-white/5 overflow-hidden">
          <div className="h-44 bg-gradient-to-r from-indigo-600/30 via-violet-600/20 to-purple-600/30 relative">
            <div className="absolute inset-0 backdrop-blur-sm" />
          </div>
          <div className="px-8 pb-8 relative">
            <div className="flex justify-between items-end -mt-16 mb-6">
              <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-tr from-indigo-500 to-purple-500 border-4 border-[#020617] shadow-2xl relative z-10 p-1">
                <div className="w-full h-full bg-slate-800 rounded-[1.8rem] flex items-center justify-center overflow-hidden">
                  {profile?.avatar_url ? <img src={profile.avatar_url} alt="avatar" /> : <span className="text-4xl text-white font-black">{profile?.full_name?.charAt(0) || 'O'}</span>}
                </div>
              </div>
              {profileId === currentUser?.id && (
                <button className="glass px-6 py-3 rounded-2xl text-sm font-bold border-white/10 hover:bg-white/5 transition-all flex items-center gap-2">
                  <Settings size={18} /> Edit Profile
                </button>
              )}
            </div>
            
            <div className="space-y-1">
              <h1 className="text-3xl font-black text-white tracking-tight uppercase">{profile?.full_name || 'Orbit User'}</h1>
              <p className="text-indigo-400 font-semibold">@{profile?.username?.split('@')[0] || 'username'}</p>
            </div>

            <div className="flex flex-wrap gap-6 mt-6 text-sm text-slate-500">
              <div className="flex items-center gap-2"><MapPin size={16} /> Workspace</div>
              <div className="flex items-center gap-2 text-indigo-400"><LinkIcon size={16} /> orbit.io</div>
              <div className="flex items-center gap-2"><Calendar size={16} /> Joined April 2024</div>
            </div>

            {/* Statistics Bar */}
            <div className="flex gap-10 mt-8 pt-8 border-t border-white/5">
              <div className="text-center group">
                <p className="font-black text-white text-xl group-hover:text-indigo-400 transition-colors uppercase">{stats.posts}</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Posts</p>
              </div>
              <div className="text-center group">
                <p className="font-black text-white text-xl group-hover:text-pink-400 transition-colors uppercase">{stats.likes}</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Likes</p>
              </div>
              <div className="text-center group border-l border-white/5 pl-10">
                <p className="font-black text-white text-xl group-hover:text-cyan-400 transition-colors uppercase flex items-center gap-2">
                  <Eye size={18} className="text-cyan-500" /> {profile?.views_count || 0}
                </p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Views</p>
              </div>
            </div>
          </div>
        </div>

        {/* User Content */}
        <h3 className="text-xl font-bold text-white px-2 mt-8 flex items-center gap-3">
          Latest Feed
          <div className="h-px flex-1 bg-white/5" />
        </h3>
        
        <div className="space-y-6">
          {posts.length > 0 ? (
            posts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="glass-card p-10 rounded-3xl text-center border-white/5">
              <p className="text-slate-500 italic">No posts yet in this orbit.</p>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  )
}
