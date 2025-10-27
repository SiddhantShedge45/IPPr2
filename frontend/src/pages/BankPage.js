import React, { useEffect, useState } from 'react';
import { API } from '../api';

export default function BankPage(){
  const [accounts,setAccounts]=useState([]); const [name,setName]=useState(''); const [balance,setBalance]=useState(0);
  const [sel,setSel]=useState(''); const [amt,setAmt]=useState(0); const [type,setType]=useState('deposit');

  async function fetchAcc(){ setAccounts(await (await fetch(`${API}/bank/accounts`)).json()); }
  async function create(){ await fetch(`${API}/bank/accounts`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name, balance})}); setName(''); setBalance(0); fetchAcc(); }
  async function txn(){ await fetch(`${API}/bank/accounts/${sel}/txn`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({type, amount: Number(amt)})}); setAmt(0); fetchAcc(); }

  useEffect(()=>{ fetchAcc(); }, []);
  return (
    <div style={{padding:20}}>
      <h2>Bank</h2>
      <div>
        <input placeholder="Account name" value={name} onChange={e=>setName(e.target.value)} />
        <input type="number" placeholder="Opening balance" value={balance} onChange={e=>setBalance(e.target.value)} />
        <button onClick={create}>Create Account</button>
      </div>

      <div style={{marginTop:12}}>
        <select value={sel} onChange={e=>setSel(e.target.value)}>
          <option value="">Select account</option>
          {accounts.map(a=> <option key={a.id} value={a.id}>{a.name} — ₹{a.balance}</option>)}
        </select>
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="deposit">Deposit</option>
          <option value="withdraw">Withdraw</option>
        </select>
        <input type="number" value={amt} onChange={e=>setAmt(e.target.value)} />
        <button onClick={txn}>Submit</button>
      </div>

      <h3>Accounts</h3>
      <ul>{accounts.map(a=> <li key={a.id}>{a.name} — ₹{a.balance}</li>)}</ul>
    </div>
  );
}
