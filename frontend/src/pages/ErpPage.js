import React, { useEffect, useState } from 'react';
import { API } from '../api';

export default function ErpPage(){
  const [emps,setEmps]=useState([]); const [name,setName]=useState(''); const [sal,setSal]=useState(0);
  async function fetchEmps(){ setEmps(await (await fetch(`${API}/erp/employees`)).json()); }
  async function add(){ await fetch(`${API}/erp/employees`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name, salary: sal})}); setName(''); setSal(0); fetchEmps(); }
  async function runPayroll(){ const paid = await (await fetch(`${API}/erp/payroll/run`, {method:'POST'})).json(); alert('Payroll run for '+paid.length+' emp(s)'); }

  useEffect(()=>{ fetchEmps(); }, []);
  return (
    <div style={{padding:20}}>
      <h2>ERP</h2>
      <div>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input type="number" placeholder="Salary" value={sal} onChange={e=>setSal(e.target.value)} />
        <button onClick={add}>Add Employee</button>
      </div>
      <button onClick={runPayroll} style={{marginTop:10}}>Run Payroll</button>

      <h3>Employees</h3>
      <ul>{emps.map(e=> <li key={e.id}>{e.name} — ₹{e.salary}</li>)}</ul>
    </div>
  );
}
