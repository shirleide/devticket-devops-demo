export class EventSoldOutError extends Error {
    constructor() {
        super('Evento lotado');
        this.code = 'EVENT_SOLD_OUT';
    }
}

export function createTicketService({ capacity = 100, registered = 99 } = {}) {
    let total = registered;

    function getEvent() {
        return {
            name: 'DevTicket Conf',
            capacity,
            registered: total,
            available: Math.max(capacity - total, 0)
        };
    }

    function register() {
        if (total >= capacity) {
            throw new EventSoldOutError();
        }

        total += 1;
        return getEvent();
    }

    return { getEvent, register };
}
