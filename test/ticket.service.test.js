import test from 'node:test';
import assert from 'node:assert/strict';
import { createTicketService, EventSoldOutError } from '../src/services/ticket.service.js';

test('o domínio recusa inscrição sem vaga', () => {
    const service = createTicketService({ capacity: 1, registered: 1 });

    assert.throws(() => service.register(), EventSoldOutError);
});

test('o domínio mantém o total após a recusa', () => {
    const service = createTicketService({ capacity: 1, registered: 1 });

    assert.throws(() => service.register());
    assert.equal(service.getEvent().registered, 1);
});
