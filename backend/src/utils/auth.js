
const jwt = require('jsonwebtoken');
const db = require('../config/db');

exports.authMiddleware = async (req, res, next) => {
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error: 'Unauthorized' });
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await db('users').where({ id: payload.id }).first();
    if(!user) return res.status(401).json({ error: 'Unauthorized' });
    req.user = { id: user.id, full_name: user.full_name, phone: user.phone, email: user.email, role: user.role };
    next();
  }catch(err){
    return res.status(401).json({ error: 'Invalid token' });
  }
};

exports.adminOnly = (req, res, next) => {
  if(req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ error: 'Forbidden' });
};
