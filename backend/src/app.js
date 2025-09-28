
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const loansRoutes = require('./routes/loans');
const paymentsRoutes = require('./routes/payments');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', usersRoutes);
app.use('/api/v1/loans', loansRoutes);
app.use('/api/v1/payments', paymentsRoutes);

app.get('/health', (req, res) => res.json({status: 'ok'}));

module.exports = app;
