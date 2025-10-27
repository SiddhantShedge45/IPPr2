import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import InventoryPage from './pages/InventoryPage';
import RailwayPage from './pages/RailwayPage';
import BankPage from './pages/BankPage';
import EcommercePage from './pages/EcommercePage';
import ErpPage from './pages/ErpPage';
import AijoPage from './pages/AijoPage';
import SwiggyPage from './pages/SwiggyPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

export default function App(){
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/inventory" element={<InventoryPage/>} />
        <Route path="/railway" element={<RailwayPage/>} />
        <Route path="/bank" element={<BankPage/>} />
        <Route path="/ecommerce" element={<EcommercePage/>} />
        <Route path="/erp" element={<ErpPage/>} />
        <Route path="/aijo" element={<AijoPage/>} />
        <Route path="/swiggy" element={<SwiggyPage/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </Router>
  );
}
