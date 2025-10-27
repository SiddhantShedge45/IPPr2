import React, { useEffect, useState } from 'react';
import { API } from '../api';

export default function AijoPage(){
  const [jobs,setJobs]=useState([]); const [name,setName]=useState(''); const [prompt,setPrompt]=useState('');
  async function fetchJobs(){ setJobs(await (await fetch(`${API}/aijo/jobs`)).json()); }
  async function submit(){ await fetch(`${API}/aijo/jobs`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name, prompt})}); setName(''); setPrompt(''); fetchJobs(); }

  useEffect(()=>{ fetchJobs(); const id=setInterval(fetchJobs,2000); return ()=>clearInterval(id); }, []);
  return (
    <div style={{padding:20}}>
      <h2>AI-Jobs</h2>
      <div>
        <input placeholder="Job name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} />
        <button onClick={submit}>Submit Job</button>
      </div>
      <h3>Jobs</h3>
      <ul>{jobs.map(j=> <li key={j.id}>{j.name} — {j.status} {j.result ? ` — result: ${j.result}`: ''}</li>)}</ul>
    </div>
  );
}
