function show(event) {
    for (const key of ['capacity', 'registered', 'available']) {
        document.getElementById(key).textContent = event[key];
    }
}

function report(status, body) {
    const label = document.getElementById('status');
    label.textContent = `HTTP ${status}`;
    label.className = status < 400 ? 'ok' : 'erro';
    document.getElementById('response').textContent = JSON.stringify(body, null, 2);
}

async function load() {
    const response = await fetch('/api/event');
    show(await response.json());
}

document.getElementById('register').addEventListener('click', async () => {
    const response = await fetch('/api/registrations', { method: 'POST' });
    const body = await response.json();
    report(response.status, body);
    await load();
});

load();
