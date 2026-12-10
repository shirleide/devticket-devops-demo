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
        total += 1;
        return getEvent();
    }

    return { getEvent, register };
}
