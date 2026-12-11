import express from 'express';
import { fileURLToPath } from 'node:url';
import { createTicketService, EventSoldOutError } from './services/ticket.service.js';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));

export function createApp(ticketService = createTicketService()) {
    const app = express();

    app.use(express.json());
    app.use(express.static(publicDir));

    app.get('/api/event', (req, res) => {
        res.status(200).json(ticketService.getEvent());
    });

    app.post('/api/registrations', (req, res) => {
        try {
            const event = ticketService.register();
            res.status(201).json({ message: 'Inscrição confirmada', event });
        } catch (error) {
            if (!(error instanceof EventSoldOutError)) {
                throw error;
            }

            res.status(409).json({ error: error.code, message: error.message });
        }
    });

    return app;
}
