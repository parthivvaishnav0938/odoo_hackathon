const { Client } = require('pg');

const client = new Client({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:ZlwQ2bF8H7M0l3gv@db.gbvgniyibwwtyjqcjokh.supabase.co:5432/postgres'
});

const vehicleUpdates = [
    { id: 'V-V05-101', capacity: 450.0, status: 'AVAILABLE' }, // T-1001 completed
    { id: 'V-T10-202', capacity: 12000.0, status: 'ON_TRIP' }, // T-1002 dispatched
    { id: 'V-B01-303', capacity: 15.0, status: 'AVAILABLE' }, // T-1003 completed
    { id: 'V-T10-208', capacity: 18500.0, status: 'AVAILABLE' }, // T-1004 draft (not dispatched yet)
    { id: 'V-V05-106', capacity: 550.0, status: 'AVAILABLE' } // T-1005 cancelled
];

async function updateVehicles() {
    try {
        await client.connect();
        for (const v of vehicleUpdates) {
            // Make sure the capacity is AT LEAST the cargo weight so the vehicle can hold these mock trips
            // Also, update the status to match if it's currently on a trip
            await client.query(`UPDATE "Vehicle" SET max_capacity = GREATEST(max_capacity, $1), status = $2 WHERE id = $3`, [v.capacity, v.status, v.id]);
            console.log(`Updated vehicle ${v.id} capacity & status`);
        }
    } catch (err) {
        console.error(err);
    } finally {
        await client.end();
    }
}

updateVehicles();
