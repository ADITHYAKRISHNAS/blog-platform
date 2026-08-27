import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchPosts } from '../api'
import './PostList.css'

function PostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>LOADING...</p>
  if (error) return <p style={{ color: 'var(--color-danger)' }}>{error}</p>

  return (
    <div className="post-feed">
      <h1>&gt; QUEST LOG</h1>
      {posts.length === 0 && <p>No posts yet. Be the first!</p>}
      {posts.map((post) => (
        <Link to={`/posts/${post.id}`} key={post.id} className="quest-card">
          <div className="quest-card-header">
            <span className="quest-tag">[{post.category ? post.category.name.toUpperCase() : 'UNCATEGORIZED'}]</span>
            <span className={`quest-status quest-status-${post.status}`}>
              {post.status === 'published' ? 'COMPLETE' : 'DRAFT'}
            </span>
          </div>
          <h2>{post.title}</h2>
          <p className="quest-meta">by {post.author_username}</p>
        </Link>
      ))}
    </div>
  )
}

export default PostList