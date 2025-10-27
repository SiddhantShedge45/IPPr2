import React, { useEffect, useState } from 'react';
import { API } from '../api';
export default function RailwayPage(){
  const [trains, setTrains] = useState([]);
  const [form, setForm] = useState({name:'', route:'', seatsAvailable:0});

  const fetchTrains = async ()=> setTrains(await (await fetch(`${API}/railway`)).json());
  const addTrain = async ()=> { await fetch(`${API}/railway`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)}); setForm({name:'',route:'',seatsAvailable:0}); fetchTrains(); };
  const book = async (id)=> { const seats = Number(prompt('Seats to book',1)); if (!seats) return; await fetch(`${API}/railway/${id}/book`, {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify({seats})}); fetchTrains(); };
  const status = async (id)=> { const s = prompt('Set status','On Time'); if (s) { await fetch(`${API}/railway/${id}/status`, {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify({status:s})}); fetchTrains(); } };

  useEffect(()=>{ fetchTrains(); }, []);
  return (
    <div style={{padding:20}}>
      <h2>Railway</h2>
      <div>
        <input placeholder="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input placeholder="route" value={form.route} onChange={e=>setForm({...form,route:e.target.value})}/>
        <input type="number" placeholder="seats" value={form.seatsAvailable} onChange={e=>setForm({...form,seatsAvailable:e.target.value})}/>
        <button onClick={addTrain}>Add Train</button>
      </div>
      <ul>
        {trains.map(t => <li key={t._id}>{t.name} — {t.route} — seats: {t.seatsAvailable} — status: {t.status}
          <button onClick={()=>book(t._id)}>Book</button>
          <button onClick={()=>status(t._id)}>Set Status</button>
        </li>)}
      </ul>
    </div>
  );
}
