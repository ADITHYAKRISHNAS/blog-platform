import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import PostList from './pages/PostList'
import PostDetail from './pages/PostDetail'
import PostEditor from './pages/PostEditor'
import Login from './pages/Login'
import Register from './pages/Register'
import MyPosts from './pages/MyPosts'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/write" element={<PostEditor />} />
        <Route path="/edit/:id" element={<PostEditor />} />
        <Route path="/my-posts" element={<MyPosts />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  )
}

export default App