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

const capacity = 100;
let registered = 99;
let protectedRule = false;

function state() {
    return { capacity, registered, available: Math.max(capacity - registered, 0) };
}

function setMode(after) {
    protectedRule = after;
    registered = 99;
    document.getElementById('mode-before').setAttribute('aria-pressed', String(!after));
    document.getElementById('mode-after').setAttribute('aria-pressed', String(after));
    document.getElementById('status').textContent = 'Aguardando';
    document.getElementById('status').className = '';
    document.getElementById('response').textContent = '';
    show(state());
}

document.getElementById('register').addEventListener('click', () => {
    if (protectedRule && registered >= capacity) {
        report(409, { error: 'EVENT_SOLD_OUT', message: 'Evento lotado' });
        return;
    }

    registered += 1;
    show(state());
    report(201, { message: 'Inscrição confirmada', event: state() });
});

document.getElementById('mode-before').addEventListener('click', () => setMode(false));
document.getElementById('mode-after').addEventListener('click', () => setMode(true));

setMode(false);
