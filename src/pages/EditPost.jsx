
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArticleAPI } from '../api'

export default function EditPost(){
  const { id } = useParams()
  const nav = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('draft')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(()=>{
    (async ()=>{
      try{
        const data = await ArticleAPI.get(id)
        setTitle(data.title); setContent(data.content); setCategory(data.category); setStatus(data.status)
      }catch(e){
        alert(e.message)
      }finally{
        setLoading(false)
      }
    })()
  }, [id])

  async function saveAs(newStatus){
    setSaving(true)
    try{
      await ArticleAPI.update(id, { title, content, category, status: newStatus ?? status })
      alert('Saved')
      nav('/')
    }catch(e){
      alert(e.message)
    }finally{ setSaving(false) }
  }

  if(loading) return <div className="muted">Loading...</div>

  return (
    <div className="grid">
      <div className="g2 grid">
        <div>
          <label>Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)}/>
        </div>
        <div>
          <label>Category</label>
          <input value={category} onChange={e=>setCategory(e.target.value)}/>
        </div>
      </div>
      <div>
        <label>Content</label>
        <textarea rows="12" value={content} onChange={e=>setContent(e.target.value)}></textarea>
      </div>
      <div className="row">
        <button disabled={saving} className="btn success" onClick={()=>saveAs('publish')}>Publish</button>
        <button disabled={saving} className="btn" onClick={()=>saveAs('draft')}>Draft</button>
        <button disabled={saving} className="btn warn" onClick={async()=>{ if(confirm('Move to Trash?')){ await saveAs('thrash') }}}>Move to Trash</button>
      </div>
    </div>
  )
}
