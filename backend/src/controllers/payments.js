
const fetch = require('node-fetch');
const db = require('../config/db');

exports.stkPush = async (req, res) => {
  // This is a sandbox-ready skeleton. Replace credentials in .env before production.
  const { phone, amount } = req.body;
  if(!phone || !amount) return res.status(400).json({ error: 'Missing fields' });
  // For dev: respond with a mock transaction request id
  return res.json({ merchantRequestID: 'mock-'+Date.now(), checkoutRequestID: 'mock-cr-'+Date.now() });
};

exports.callback = async (req, res) => {
  // Safaricom will POST confirmations here. For now we accept and log.
  console.log('MPESA callback received:', req.body);
  res.json({ result: 'ok' });
};
