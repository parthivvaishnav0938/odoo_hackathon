const { Client } = require('pg');
const client = new Client({ connectionString: process.env.DATABASE_URL || 'postgresql://postgres:ZlwQ2bF8H7M0l3gv@db.gbvgniyibwwtyjqcjokh.supabase.co:5432/postgres' });
client.connect().then(() => {
    return client.query(`SELECT * FROM "Vehicle" WHERE status = 'AVAILABLE' LIMIT 1`);
}).then(res => {
    console.log(JSON.stringify(res.rows, null, 2));
}).catch(e => console.error(e)).finally(() => client.end());
