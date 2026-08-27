import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { fetchPost, fetchCategories, createPost, updatePost } from '../api'
import './PostEditor.css'

function PostEditor() {
  const { id } = useParams()
  const isEditing = !!id
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [status, setStatus] = useState('draft')
  const [image, setImage] = useState(null)
  const [categories, setCategories] = useState([])
  const [error, setError] = useState('')

  const editor = useEditor({
    extensions: [StarterKit],
    content: '',
  })

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {})
    if (isEditing) {
      fetchPost(id).then((post) => {
        setTitle(post.title)
        setStatus(post.status)
        if (post.category) setCategoryId(post.category.id)
        if (editor) editor.commands.setContent(post.content)
      })
    }
  }, [id, editor])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const content = editor.getHTML()
    const formData = new FormData()
    formData.append('title', title)
    formData.append('content', content)
    formData.append('status', status)
    if (categoryId) formData.append('category_id', categoryId)
    if (!isEditing) {
      const slug = title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-')
      formData.append('slug', slug)
    }
    if (image) formData.append('featured_image', image)

    try {
      const post = isEditing ? await updatePost(id, formData) : await createPost(formData)
      navigate(`/posts/${post.id}`)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="editor-page">
      <h1>&gt; {isEditing ? 'EDIT POST' : 'NEW POST'}</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="TITLE" value={title} onChange={(e) => setTitle(e.target.value)} required />

        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">-- No category --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <div className="editor-toolbar">
          <button type="button" onClick={() => editor.chain().focus().toggleBold().run()}>B</button>
          <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()}>I</button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
          <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()}>LIST</button>
        </div>
        <EditorContent editor={editor} className="editor-content" />

        <label className="file-label">
          FEATURED IMAGE
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </label>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="draft">Save as Draft</option>
          <option value="published">Publish</option>
        </select>

        <button type="submit">{isEditing ? 'SAVE CHANGES' : 'SUBMIT'}</button>
        {error && <p style={{ color: 'var(--color-danger)' }}>{error}</p>}
      </form>
    </div>
  )
}

export default PostEditor