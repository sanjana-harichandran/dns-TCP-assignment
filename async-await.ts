import { createConnection } from 'node:net';
import { createInterface } from 'node:readline';

const HOST: string = '0.tcp.eu.ngrok.io';   // ← replace with the IP your prof gives
const PORT: number = 27025;              // ← replace with the port your prof gives

const client = createConnection({ host: HOST, port: PORT }, function (): void {
    console.log('Connected! Type a message and press Enter.');

    const input = createInterface({ input: process.stdin });

    input.on('line', function (text: string): void {
        client.write(text + "\n");
    });
});

client.on('error', function (error: Error): void {
    console.log('Connection error:', error.message);
});