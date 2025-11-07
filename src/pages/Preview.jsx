
import { useEffect, useState } from 'react'
import { ArticleAPI } from '../api'

export default function Preview(){
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const perPage = 5

  async function load(){
    const offset = (page-1) * perPage
    const data = await ArticleAPI.list({limit: perPage, offset, status: 'publish', order_by:'id_desc'})
    setItems(data)
  }

  useEffect(()=>{ load() }, [page])

  return (
    <div>
      <h3 style={{marginTop:0}}>Preview (Published)</h3>
      <div className="grid">
        {items.length===0 ? <p className="muted">No posts.</p> : items.map(p => (
          <article key={p.id} className="card" style={{marginBottom:12}}>
            <h3 style={{margin:'0 0 6px'}}>{p.title}</h3>
            <div className="row" style={{marginBottom:10}}>
              <span className="pill">{p.category}</span>
              <span className="pill status-publish">published</span>
              <span className="muted">ID: {p.id}</span>
            </div>
            <p className="muted">{p.content.slice(0,180)}...</p>
          </article>
        ))}
      </div>

      <div className="row pagination">
        <button className="btn" disabled={page===1} onClick={()=>setPage(p=>p-1)}>Prev</button>
        <span className="pill">Page {page}</span>
        <button className="btn" onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  )
}
