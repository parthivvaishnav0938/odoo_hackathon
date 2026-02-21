const { Client } = require('pg');

const client = new Client({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:ZlwQ2bF8H7M0l3gv@db.gbvgniyibwwtyjqcjokh.supabase.co:5432/postgres'
});

const trips = [
    { id: 'T-1001', vehicle_id: 'V-V05-101', driver_id: 'D001', cargo_weight: 450.0, origin: 'Warehouse A', destination: 'Downtown Hub', status: 'COMPLETED', start_odometer: 12450.5, end_odometer: 12580.5, revenue: 500.00, created_at: '2026-02-18 08:00:00' },
    { id: 'T-1002', vehicle_id: 'V-T10-202', driver_id: 'D005', cargo_weight: 12000.0, origin: 'Port Terminal', destination: 'Industrial Park', status: 'DISPATCHED', start_odometer: 45200.0, end_odometer: null, revenue: 2500.00, created_at: '2026-02-19 09:30:00' },
    { id: 'T-1003', vehicle_id: 'V-B01-303', driver_id: 'D003', cargo_weight: 15.0, origin: 'Central Kitchen', destination: 'Residential Block B', status: 'COMPLETED', start_odometer: 3200.2, end_odometer: 3215.7, revenue: 45.00, created_at: '2026-02-20 12:15:00' },
    { id: 'T-1004', vehicle_id: 'V-T10-208', driver_id: 'D002', cargo_weight: 18500.0, origin: 'North Plant', destination: 'South Depot', status: 'DRAFT', start_odometer: null, end_odometer: null, revenue: 3200.00, created_at: '2026-02-21 10:00:00' },
    { id: 'T-1005', vehicle_id: 'V-V05-106', driver_id: 'D001', cargo_weight: 550.0, origin: 'Warehouse B', destination: 'Airport Cargo', status: 'CANCELLED', start_odometer: null, end_odometer: null, revenue: 0.00, created_at: '2026-02-21 14:00:00' }
];

async function seedData() {
    try {
        await client.connect();

        for (const trip of trips) {
            // Check if vehicle exists
            const vRes = await client.query('SELECT id FROM "Vehicle" WHERE id = $1', [trip.vehicle_id]);
            if (vRes.rows.length === 0) {
                console.log(`Skipping trip ${trip.id} - Vehicle ${trip.vehicle_id} does not exist.`);
                // Auto-create dummy vehicle
                await client.query(
                    `INSERT INTO "Vehicle" (id, name, license_plate, max_capacity, odometer, status, acquisition_cost, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT DO NOTHING`,
                    [trip.vehicle_id, 'Dummy Model', `DUMMY-${trip.vehicle_id}`, trip.cargo_weight * 2, trip.start_odometer || 0, 'AVAILABLE', 20000, new Date()]
                );
                console.log(`Created dummy vehicle ${trip.vehicle_id}`);
            }

            // Check if driver exists
            const dRes = await client.query('SELECT id FROM "Driver" WHERE id = $1', [trip.driver_id]);
            if (dRes.rows.length === 0) {
                console.log(`Skipping trip ${trip.id} - Driver ${trip.driver_id} does not exist.`);
                await client.query(
                    `INSERT INTO "Driver" (id, name, license_number, license_expiry, category, status, safety_score, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT DO NOTHING`,
                    [trip.driver_id, 'Dummy Driver', `LIC-${trip.driver_id}`, new Date(Date.now() + 10000000000), 'Standard', 'ON_DUTY', 100, new Date()]
                );
                console.log(`Created dummy driver ${trip.driver_id}`);
            }

            const query = `
                INSERT INTO "Trip" (id, vehicle_id, driver_id, cargo_weight, origin, destination, status, start_odometer, end_odometer, revenue, created_at)
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
                ON CONFLICT (id) DO UPDATE SET
                    vehicle_id = EXCLUDED.vehicle_id,
                    driver_id = EXCLUDED.driver_id,
                    cargo_weight = EXCLUDED.cargo_weight,
                    origin = EXCLUDED.origin,
                    destination = EXCLUDED.destination,
                    status = EXCLUDED.status,
                    start_odometer = EXCLUDED.start_odometer,
                    end_odometer = EXCLUDED.end_odometer,
                    revenue = EXCLUDED.revenue,
                    created_at = EXCLUDED.created_at
            `;
            const values = [
                trip.id, trip.vehicle_id, trip.driver_id, trip.cargo_weight, trip.origin, trip.destination, trip.status, trip.start_odometer, trip.end_odometer, trip.revenue, trip.created_at
            ];
            await client.query(query, values);
            console.log(`Inserted/Updated trip ${trip.id}`);
        }
    } catch (err) {
        console.error("Error inserting trip data:", err);
    } finally {
        await client.end();
    }
}

seedData();
