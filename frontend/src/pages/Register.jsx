
import React, {useState} from 'react';
import axios from 'axios';
export default function Register(){
  const [full_name,setFull]=useState(''); const [phone,setPhone]=useState(''); const [password,setPassword]=useState('');
  const register = async () => {
    try{
      const res = await axios.post(process.env.REACT_APP_API_BASE + '/auth/register', { full_name, phone, password });
      alert('Registered. You can now login.');
    }catch(err){ alert(err.response?.data?.error || 'Registration failed'); }
  };
  return <div style={{padding:20}}>
    <h2>Register</h2>
    <input placeholder='Full name' value={full_name} onChange={e=>setFull(e.target.value)} /><br/>
    <input placeholder='Phone' value={phone} onChange={e=>setPhone(e.target.value)} /><br/>
    <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
    <button onClick={register}>Register</button>
  </div>;
}
