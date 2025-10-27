import React, { useEffect, useState } from 'react';
import { API } from '../api';

export default function SwiggyPage(){
  const [restaurants,setRestaurants]=useState([]); const [orders,setOrders]=useState([]);
  const [restId,setRestId]=useState(''); const [customer,setCustomer]=useState('');

  async function fetchAll(){ setRestaurants(await (await fetch(`${API}/swiggy/restaurants`)).json()); }
  async function place(){ const items = [{ id: 'm1', qty:1 }]; const o = await (await fetch(`${API}/swiggy/order`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({restaurantId:restId, items, customer})})).json(); setOrders(prev=>[...prev, o]); }

  useEffect(()=>{ fetchAll(); }, []);
  return (
    <div style={{padding:20}}>
      <h2>Swiggy</h2>
      <div>
        <select value={restId} onChange={e=>setRestId(e.target.value)}>
          <option value="">Select restaurant</option>
          {restaurants.map(r=> <option value={r.id} key={r.id}>{r.name}</option>)}
        </select>
        <input placeholder="Customer name" value={customer} onChange={e=>setCustomer(e.target.value)} />
        <button onClick={place}>Place Order</button>
      </div>

      <h3>Orders</h3>
      <ul>{orders.map(o=> <li key={o.id}>Order {o.id} — {o.status}</li>)}</ul>
    </div>
  );
}
