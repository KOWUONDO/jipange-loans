
import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Dashboard(){
  const [loans,setLoans]=useState([]); const [amount,setAmount]=useState(''); const [term,setTerm]=useState(1);
  const token = localStorage.getItem('token');
  useEffect(()=>{ if(!token) return; axios.get(process.env.REACT_APP_API_BASE + '/loans',{ headers: { Authorization: 'Bearer '+token }}).then(r=>setLoans(r.data.loans)).catch(()=>{}); },[]);
  const apply = async () => {
    try{
      await axios.post(process.env.REACT_APP_API_BASE + '/loans', { amount_requested: amount, term_months: term }, { headers: { Authorization: 'Bearer '+token }});
      alert('Loan applied');
    }catch(err){ alert(err.response?.data?.error || 'Apply failed'); }
  };
  return <div style={{padding:20}}>
    <h2>Dashboard</h2>
    <div>
      <h3>Apply for Loan</h3>
      <input placeholder='Amount' value={amount} onChange={e=>setAmount(e.target.value)} /><br/>
      <input placeholder='Term (months)' value={term} onChange={e=>setTerm(e.target.value)} /><br/>
      <button onClick={apply}>Apply</button>
    </div>
    <div>
      <h3>Your Loans</h3>
      <ul>{loans.map(l=> <li key={l.id}>{l.id} - KSh {l.amount_requested} - {l.status}</li>)}</ul>
    </div>
  </div>;
}
