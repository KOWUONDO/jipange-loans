
const fs = require('fs');
const path = require('path');
const db = require('../config/db');

async function run(){
  const sql = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'migrations', '001_init_tables.sql'), 'utf8');
  await db.raw(sql);
  console.log('Migrations executed');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
