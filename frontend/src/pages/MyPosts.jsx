import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { fetchMyPosts, getAccess } from '../api'
import './PostList.css'

function MyPosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!getAccess()) {
      navigate('/login')
      return
    }
    fetchMyPosts()
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>LOADING...</p>
  if (error) return <p style={{ color: 'var(--color-danger)' }}>{error}</p>

  return (
    <div className="post-feed">
      <h1>&gt; MY POSTS</h1>
      {posts.length === 0 && <p>You haven't written anything yet.</p>}
      {posts.map((post) => (
        <div key={post.id} className="quest-card">
          <div className="quest-card-header">
            <span className="quest-tag">[{post.category ? post.category.name.toUpperCase() : 'UNCATEGORIZED'}]</span>
            <span className={`quest-status quest-status-${post.status}`}>
              {post.status === 'published' ? 'COMPLETE' : 'DRAFT'}
            </span>
          </div>
          <h2>{post.title}</h2>
          <div className="quest-card-actions">
            <Link to={`/posts/${post.id}`}>VIEW</Link>
            <Link to={`/edit/${post.id}`}>EDIT</Link>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MyPosts