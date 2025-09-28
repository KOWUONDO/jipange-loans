
import React, {useState} from 'react';
import axios from 'axios';
export default function Login(){
  const [phone,setPhone]=useState(''); const [password,setPassword]=useState('');
  const login = async () => {
    try{
      const res = await axios.post(process.env.REACT_APP_API_BASE + '/auth/login', { phone, password });
      localStorage.setItem('token', res.data.token);
      alert('Logged in');
    }catch(err){ alert(err.response?.data?.error || 'Login failed'); }
  };
  return <div style={{padding:20}}>
    <h2>Login</h2>
    <input placeholder='Phone' value={phone} onChange={e=>setPhone(e.target.value)} /><br/>
    <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
    <button onClick={login}>Login</button>
  </div>;
}
