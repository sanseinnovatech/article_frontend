
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArticleAPI } from '../api'

export default function AddNew(){
  const nav = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(status){
    try{
      setSaving(true)
      await ArticleAPI.create({ title, content, category, status })
      alert('Saved')
      nav('/')
    }catch(e){
      alert(e.message)
    }finally{
      setSaving(false)
    }
  }

  return (
    <div className="grid">
      <div className="g2 grid">
        <div>
          <label>Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="min 20 chars"/>
        </div>
        <div>
          <label>Category</label>
          <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="min 3 chars"/>
        </div>
      </div>
      <div>
        <label>Content</label>
        <textarea rows="12" value={content} onChange={e=>setContent(e.target.value)} placeholder="min 200 chars"></textarea>
      </div>
      <div className="row">
        <button disabled={saving} className="btn success" onClick={()=>submit('publish')}>Publish</button>
        <button disabled={saving} className="btn" onClick={()=>submit('draft')}>Draft</button>
      </div>
      <p className="muted">Title ≥ 20, Content ≥ 200, Category ≥ 3. Status: publish | draft | thrash</p>
    </div>
  )
}
