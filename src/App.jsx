import { Link, Routes, Route } from 'react-router-dom'
import AllPosts from './pages/AllPosts'
import AddNew from './pages/AddNew'
import EditPost from './pages/EditPost'
import Preview from './pages/Preview'
import { getSavedTheme, applyTheme } from './theme'
import { useEffect, useState } from 'react'

function ThemeDropdown(){
  const [mode, setMode] = useState('system')
  useEffect(()=>{ setMode(getSavedTheme()) },[])
  function onChange(e){
    const m = e.target.value
    setMode(m); applyTheme(m)
  }
  return (
    <select className="theme-select" value={mode} onChange={onChange} title="Theme">
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  )
}

function TopNav(){
  return (
    <header className="wrap">
      <div className="header-bar">
        {/* Kiri: Brand */}
        <div className="brand">
          <span style={{fontSize:22}}>📝</span>
          <h2>Article Dashboard</h2>
        </div>

        {/* Tengah/Kanan: Nav */}
        <nav>
          <Link className="btn" to="/">All Posts</Link>
          <Link className="btn" to="/add">Add New</Link>
          <Link className="btn" to="/preview">Preview</Link>
        </nav>

        {/* Kanan: Actions (API info + Theme) */}
        <div className="actions">
          <span className="pill muted">API: http://127.0.0.1:8000</span>
          <ThemeDropdown />
        </div>
      </div>
    </header>
  )
}

export default function App(){
  return (
    <div>
      <TopNav />
      <main className="wrap">
        <div className="card">
          <Routes>
            <Route index element={<AllPosts/>} />
            <Route path="/add" element={<AddNew/>} />
            <Route path="/edit/:id" element={<EditPost/>} />
            <Route path="/preview" element={<Preview/>} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
