
const db = require('../config/db');
const DEFAULT_INTEREST = parseFloat(process.env.DEFAULT_INTEREST_RATE || '25.0');

exports.apply = async (req, res) => {
  try{
    const { amount_requested, term_months, purpose } = req.body;
    if(!amount_requested || !term_months) return res.status(400).json({ error: 'Missing fields' });
    const user_id = req.user.id;
    const [loan] = await db('loans').insert({
      user_id, amount_requested, interest_rate: DEFAULT_INTEREST, term_months, status: 'pending'
    }).returning(['id','user_id','amount_requested','interest_rate','status','applied_at']);
    res.json({ loan });
  }catch(err){
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};

exports.list = async (req, res) => {
  try{
    if(req.user.role === 'admin'){
      const rows = await db('loans').orderBy('applied_at','desc');
      return res.json({ loans: rows });
    } else {
      const rows = await db('loans').where({ user_id: req.user.id }).orderBy('applied_at','desc');
      return res.json({ loans: rows });
    }
  }catch(err){
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};

exports.get = async (req, res) => {
  try{
    const loan = await db('loans').where({ id: req.params.id }).first();
    if(!loan) return res.status(404).json({ error: 'Not found' });
    if(req.user.role !== 'admin' && loan.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    res.json({ loan });
  }catch(err){
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};

exports.approve = async (req, res) => {
  try{
    const loan = await db('loans').where({ id: req.params.id }).first();
    if(!loan) return res.status(404).json({ error: 'Not found' });
    const amount_approved = req.body.amount_approved || loan.amount_requested;
    const total = parseFloat(amount_approved) + (parseFloat(amount_approved) * parseFloat(loan.interest_rate) / 100.0);
    const due_date = new Date(); due_date.setMonth(due_date.getMonth() + loan.term_months);
    const [updated] = await db('loans').where({ id: loan.id }).update({
      amount_approved, total_repayable: total, status: 'approved', approved_at: new Date(), due_date
    }).returning(['id','amount_approved','total_repayable','status','due_date']);
    res.json({ loan: updated });
  }catch(err){
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};

exports.reject = async (req, res) => {
  try{
    const loan = await db('loans').where({ id: req.params.id }).first();
    if(!loan) return res.status(404).json({ error: 'Not found' });
    await db('loans').where({ id: loan.id }).update({ status: 'rejected' });
    res.json({ ok: true });
  }catch(err){
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};
