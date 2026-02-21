const http = require('http');

async function testApi() {
    try {
        const loginRes = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
        });

        // If login fails because user doesn't exist, we'll register first
        if (!loginRes.ok) {
            await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: 'TestUser', email: 'test@example.com', password: 'password123', role: 'FLEET_MANAGER' })
            });
            const retryLogin = await fetch('http://localhost:3000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
            });
            var authData = await retryLogin.json();
        } else {
            var authData = await loginRes.json();
        }

        const token = authData.data.token;

        const vehiclesRes = await fetch('http://localhost:3000/api/vehicles?limit=100', {
            headers: { 'Authorization': 'Bearer ' + token }
        });
        const vehiclesData = await vehiclesRes.json();
        console.log("Vehicles API response:");
        console.log(JSON.stringify(vehiclesData.data.vehicles[0], null, 2));

    } catch (e) {
        console.error(e);
    }
}

testApi();
