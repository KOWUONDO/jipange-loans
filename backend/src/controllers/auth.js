
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const DEFAULT_INTEREST = parseFloat(process.env.DEFAULT_INTEREST_RATE || '25.0');

function signToken(user){
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '3600s' });
}

exports.register = async (req, res) => {
  try{
    const { full_name, phone, email, password, national_id } = req.body;
    if(!phone || !password || !full_name) return res.status(400).json({error:'Missing required fields'});
    const existing = await db('users').where({ phone }).first();
    if(existing) return res.status(400).json({error:'Phone already registered'});
    const hash = await bcrypt.hash(password, 12);
    const [user] = await db('users').insert({
      full_name, phone, email, national_id, password_hash: hash
    }).returning(['id','full_name','phone','email','role']);
    const token = signToken(user);
    res.json({ user, token });
  }catch(err){
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try{
    const { phone, password } = req.body;
    if(!phone || !password) return res.status(400).json({error:'Missing credentials'});
    const user = await db('users').where({ phone }).first();
    if(!user) return res.status(400).json({error:'Invalid credentials'});
    const match = await bcrypt.compare(password, user.password_hash);
    if(!match) return res.status(400).json({error:'Invalid credentials'});
    const token = signToken(user);
    res.json({ user: { id:user.id, full_name:user.full_name, phone:user.phone, email:user.email, role:user.role }, token });
  }catch(err){
    console.error(err); res.status(500).json({ error: 'Server error' });
  }
};
