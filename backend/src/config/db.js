
const knex = require('knex');
const config = {
  client: 'pg',
  connection: process.env.DATABASE_URL,
  pool: { min: 2, max: 10 }
};
module.exports = knex(config);
