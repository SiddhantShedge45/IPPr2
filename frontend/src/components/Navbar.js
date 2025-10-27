import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  const apps = ['inventory','railway','bank','ecommerce','erp','aijo','swiggy'];
  return (
    <nav style={{padding:12, display:'flex', gap:12, background:'#222', color:'#fff', alignItems:'center'}}>
      <div style={{fontWeight:700}}>Fullstack</div>
      {apps.map(a=> <Link key={a} to={`/${a}`} style={{color:'#fff', textTransform:'capitalize'}}>{a}</Link>)}
      <div style={{marginLeft:'auto'}}><Link to="/login" style={{color:'#fff'}}>Login</Link></div>
    </nav>
  );
}
