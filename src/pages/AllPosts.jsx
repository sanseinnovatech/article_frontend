
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArticleAPI } from '../api'

const TABS = ['publish','draft','thrash']

export default function AllPosts(){
  const [tab, setTab] = useState('publish')
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [q, setQ] = useState('')

  const statusLabel = (s)=> s==='publish'?'Published':(s==='draft'?'Drafts':'Trashed')

  async function load(){
    setLoading(true)
    try{
      const data = await ArticleAPI.list({limit:100, offset:0, status: tab, q})
      setRows(data)
    }catch(e){
      alert(e.message)
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{ load() }, [tab])
  
  return (
    <div>
      <div className="tabs">
        {TABS.map(t => (
          <button key={t} className={'tab ' + (tab===t?'active':'')} onClick={()=>setTab(t)}>
            {statusLabel(t)}
          </button>
        ))}
      </div>

      <div className="row" style={{marginBottom:12}}>
        <input placeholder="Search title/content..." value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn" onClick={load}>Search</button>
      </div>

      <div style={{overflowX:'auto'}}>
        <table>
          <thead>
            <tr>
              <th style={{width:'45%'}}>Title</th>
              <th style={{width:'25%'}}>Category</th>
              <th style={{width:'15%'}}>Status</th>
              <th style={{width:'15%'}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading?(
              <tr><td colSpan="4" className="muted">Loading...</td></tr>
            ):rows.length===0?(
              <tr><td colSpan="4" className="muted">No data</td></tr>
            ):rows.map(r => (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td><span className="pill">{r.category}</span></td>
                <td>
                  <span className={'pill status-' + r.status}>{r.status}</span>
                </td>
                <td className="row">
                  <Link className="btn" to={`/edit/${r.id}`} title="Edit">✏️</Link>
                  <button className="btn warn" title="Trash" onClick={async()=>{
                    if(!confirm('Move to Trash?')) return
                    await ArticleAPI.update(r.id, {status:'thrash'})
                    load()
                  }}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
