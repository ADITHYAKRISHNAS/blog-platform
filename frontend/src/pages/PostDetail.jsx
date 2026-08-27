import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchPost, fetchComments, postComment, getAccess } from '../api'
import './PostDetail.css'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [error, setError] = useState('')
  const [commentError, setCommentError] = useState('')

  useEffect(() => {
    loadPost()
    loadComments()
  }, [id])

  async function loadPost() {
    try {
      setPost(await fetchPost(id))
    } catch (err) {
      setError(err.message)
    }
  }

  async function loadComments() {
    try {
      setComments(await fetchComments(id))
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleCommentSubmit(e) {
    e.preventDefault()
    if (!newComment.trim()) return
    try {
      await postComment(id, newComment)
      setNewComment('')
      setCommentError('Comment submitted! It will appear once approved.')
    } catch (err) {
      setCommentError(err.message)
    }
  }

  if (error) return <p style={{ color: 'var(--color-danger)' }}>{error}</p>
  if (!post) return <p>LOADING...</p>

  return (
    <article className="post-detail">
      <span className="quest-tag">[{post.category ? post.category.name.toUpperCase() : 'UNCATEGORIZED'}]</span>
      <h1>{post.title}</h1>
      <p className="post-meta">by {post.author_username}</p>

      {post.featured_image && <img src={post.featured_image} alt={post.title} className="post-image" />}

      <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />

      <div className="comments-section">
        <h2>&gt; COMMENTS</h2>

        {getAccess() ? (
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Type your message..."
              rows={3}
            />
            <button type="submit">SEND</button>
          </form>
        ) : (
          <p>Log in to leave a comment.</p>
        )}
        {commentError && <p className="comment-status">{commentError}</p>}

        {comments.length === 0 ? (
          <p>No comments yet.</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="comment">
              <span className="comment-user">{c.username}:</span> {c.content}
            </div>
          ))
        )}
      </div>
    </article>
  )
}

export default PostDetail