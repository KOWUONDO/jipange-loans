
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

export default function App(){
  return (
    <BrowserRouter>
      <nav style={{padding:10, background:'#0a74da', color:'#fff'}}>
        <Link to='/' style={{color:'#fff', marginRight:15}}>Jipange Loans</Link>
        <Link to='/login' style={{color:'#fff', marginRight:10}}>Login</Link>
        <Link to='/register' style={{color:'#fff'}}>Register</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  );
}
